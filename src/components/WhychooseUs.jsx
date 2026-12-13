"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

/* ---------- Illustrations (inline SVG, brand blue, light background) ---------- */
const svgProps = {
  viewBox: "0 0 320 200",
  className: "h-full w-full",
  preserveAspectRatio: "xMidYMid meet",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
};

const RoiArt = () => (
  <svg {...svgProps}>
    <rect x="70" y="26" width="180" height="150" rx="10" fill="#fff" stroke="#c7d8f7" strokeWidth="2" />
    <rect x="95" y="124" width="24" height="36" rx="2" fill="#93b8ff" />
    <rect x="130" y="106" width="24" height="54" rx="2" fill="#5b93ff" />
    <rect x="165" y="88" width="24" height="72" rx="2" fill="#3b82f6" />
    <rect x="200" y="64" width="24" height="96" rx="2" fill="#145bdb" />
    <polyline points="92,100 128,82 160,68 212,44" stroke="#145bdb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M198 42 L214 42 L214 58" stroke="#145bdb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="252" cy="40" r="22" fill="#145bdb" />
    <text x="252" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">ROI</text>
  </svg>
);

const ReportArt = () => (
  <svg {...svgProps}>
    <rect x="50" y="22" width="220" height="156" rx="10" fill="#fff" stroke="#c7d8f7" strokeWidth="2" />
    <rect x="50" y="22" width="220" height="26" rx="10" fill="#eef4ff" />
    <circle cx="66" cy="35" r="4" fill="#93b8ff" />
    <circle cx="80" cy="35" r="4" fill="#93b8ff" />
    <circle cx="94" cy="35" r="4" fill="#93b8ff" />
    <circle cx="100" cy="94" r="28" fill="#dbe7ff" />
    <path d="M100 94 L100 66 A28 28 0 0 1 126 104 Z" fill="#145bdb" />
    <path d="M100 94 L126 104 A28 28 0 0 1 80 116 Z" fill="#5b93ff" />
    <line x1="150" y1="126" x2="252" y2="126" stroke="#c7d8f7" strokeWidth="2" />
    <polyline points="150,118 172,98 192,106 214,78 248,66" stroke="#145bdb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="70" y="142" width="130" height="8" rx="4" fill="#dbe7ff" />
    <rect x="70" y="158" width="86" height="8" rx="4" fill="#eef4ff" />
  </svg>
);

const SupportArt = () => (
  <svg {...svgProps}>
    <path d="M84 168 Q130 112 176 168Z" fill="#3b82f6" />
    <circle cx="130" cy="86" r="26" fill="#93b8ff" />
    <path d="M104 86 A26 26 0 0 1 156 86" stroke="#0c2c5b" strokeWidth="5" strokeLinecap="round" />
    <rect x="98" y="82" width="9" height="20" rx="3.5" fill="#0c2c5b" />
    <rect x="153" y="82" width="9" height="20" rx="3.5" fill="#0c2c5b" />
    <path d="M158 100 Q152 116 136 116" stroke="#0c2c5b" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="192" y="34" width="86" height="50" rx="12" fill="#dbe7ff" stroke="#93b8ff" strokeWidth="2" />
    <path d="M208 84 L202 100 L224 84Z" fill="#dbe7ff" stroke="#93b8ff" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="216" cy="59" r="4" fill="#145bdb" />
    <circle cx="235" cy="59" r="4" fill="#145bdb" />
    <circle cx="254" cy="59" r="4" fill="#145bdb" />
    <rect x="200" y="110" width="66" height="32" rx="11" fill="#145bdb" />
    <circle cx="220" cy="126" r="3.4" fill="#fff" />
    <circle cx="233" cy="126" r="3.4" fill="#fff" />
    <circle cx="246" cy="126" r="3.4" fill="#fff" />
  </svg>
);

const TrackArt = () => (
  <svg {...svgProps}>
    <path d="M90 130 A70 70 0 0 1 230 130" stroke="#dbe7ff" strokeWidth="16" strokeLinecap="round" />
    <path d="M90 130 A70 70 0 0 1 209.5 80.5" stroke="#145bdb" strokeWidth="16" strokeLinecap="round" />
    <line x1="160" y1="130" x2="195.4" y2="94.6" stroke="#0c2c5b" strokeWidth="4" strokeLinecap="round" />
    <circle cx="160" cy="130" r="9" fill="#0c2c5b" />
    <polyline points="70,172 110,172 124,152 140,188 156,162 170,172 250,172" stroke="#3b82f6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Content ---------- */
const reasons = [
  {
    art: RoiArt,
    title: "ROI-focused strategies",
    desc: "Every campaign is designed to deliver measurable returns on your investment.",
    points: [
      "Clear goals and KPIs set before launch",
      "Budget focused on what converts",
      "Ongoing optimisation of every campaign",
    ],
  },
  {
    art: ReportArt,
    title: "Transparent reporting",
    desc: "Real-time dashboards and regular reports so you always know where your money goes.",
    points: [
      "Real-time dashboards you can check anytime",
      "Regular, easy-to-read performance reports",
      "A clear view of where your budget goes",
    ],
  },
  {
    art: SupportArt,
    title: "Dedicated support",
    desc: "A personal account manager and responsive team available when you need us.",
    points: [
      "A personal account manager for your brand",
      "Quick responses when you need us",
      "Open communication at every step",
    ],
  },
  {
    art: TrackArt,
    title: "Performance tracking",
    desc: "Advanced analytics and KPI tracking to continuously optimize your campaigns.",
    points: [
      "Advanced analytics across every channel",
      "KPI tracking against your goals",
      "Data-led changes to improve results",
    ],
  },
];

/* ---------- Flip card ---------- */
const FlipCard = ({ r, i }) => {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
      className="h-[440px] border-b border-r border-[#dce0e6] md:h-[480px] [perspective:1200px]"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${r.title} - tap to see details`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className={`relative h-full w-full cursor-pointer outline-none transition-transform duration-700 ease-out [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-brand ${
          flipped
            ? "[transform:rotateY(180deg)]"
            : "hover:[transform:rotateY(180deg)]"
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col bg-white [backface-visibility:hidden]">
          <div
            className="relative h-[220px] border-b border-[#dce0e6] px-6 py-4"
            style={{
              background: "linear-gradient(150deg, #eef4ff 0%, #dbe7ff 100%)",
            }}
          >
            <span className="absolute right-4 top-4 z-10 text-[10.7px] text-[#7d8aa3]">
              0{i + 1}
            </span>
            <r.art />
          </div>

          <div className="flex flex-1 flex-col justify-between p-7">
            <h3 className="font-heading text-[clamp(1.5rem,2vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.05em] text-ink">
              {r.title}
            </h3>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-brand-deep">
              Hover to see details
            </p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col justify-between bg-brand-deep p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <span className="text-[10.7px] text-[#c9dcff]">0{i + 1}</span>
            <h3 className="mt-4 font-heading text-[clamp(1.5rem,2vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.05em]">
              {r.title}
            </h3>
            <p className="mt-5 text-[14px] leading-[1.65] text-[#d9e7ff]">
              {r.desc}
            </p>
          </div>

          <ul className="list-none space-y-3 border-t border-white/25 pt-6">
            {r.points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-[13.5px] leading-[1.5] text-white"
              >
                <Check size={16} className="mt-[3px] shrink-0 text-[#c9dcff]" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

const WhyChooseUs = () => (
  <section
    id="why-us"
    className="bg-white px-6 py-24 font-body md:px-[5vw] md:py-36"
  >
    <div className="mx-auto max-w-[1669px]">
      {/* Eyebrow */}
      <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
        <span className="text-brand-deep">03</span>
        <span className="uppercase text-[#656c78]">Why BrandKural</span>
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mt-12 whitespace-nowrap font-heading text-[clamp(1.9rem,5.9vw,6.8rem)] font-medium leading-[1] tracking-[-0.055em] text-ink"
      >
        Built for <span className="text-brand">your success.</span>
      </motion.h2>

      <p className="mt-6 max-w-[520px] text-base leading-[1.65] text-[#646b76]">
        We focus on performance, transparency, and long-term growth so your
        business gets real marketing results.
      </p>

      {/* Cards */}
      <div className="mt-16 grid grid-cols-1 border-l border-t border-[#dce0e6] sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <FlipCard key={r.title} r={r} i={i} />
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
