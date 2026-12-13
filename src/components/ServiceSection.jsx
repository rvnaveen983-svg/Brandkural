"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

/* ---------- Service illustrations (inline SVG, brand blue) ---------- */
const svgProps = {
  viewBox: "0 0 320 170",
  className: "h-full w-full",
  preserveAspectRatio: "xMidYMid meet",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
};

const SocialArt = () => (
  <svg {...svgProps}>
    <circle cx="160" cy="85" r="70" fill="rgba(59,130,246,0.10)" />
    <rect x="125" y="16" width="70" height="138" rx="12" fill="#0b1c38" stroke="#3b82f6" strokeWidth="2" />
    <rect x="134" y="30" width="52" height="50" rx="6" fill="#145bdb" opacity="0.55" />
    <circle cx="160" cy="48" r="8" fill="#73a5ff" />
    <path d="M146 78 Q160 56 174 78Z" fill="#73a5ff" opacity="0.8" />
    <rect x="134" y="90" width="52" height="6" rx="3" fill="#3b82f6" opacity="0.6" />
    <rect x="134" y="102" width="34" height="6" rx="3" fill="#3b82f6" opacity="0.35" />
    <circle cx="224" cy="52" r="20" fill="#145bdb" />
    <path d="M224 64 C212 56 214 45 220 45 C222 45 224 47 224 49 C224 47 226 45 228 45 C234 45 236 56 224 64Z" fill="#fff" />
    <rect x="62" y="44" width="48" height="32" rx="9" fill="#3b82f6" opacity="0.8" />
    <path d="M78 76 L72 88 L92 76Z" fill="#3b82f6" opacity="0.8" />
    <circle cx="76" cy="60" r="2.6" fill="#fff" />
    <circle cx="86" cy="60" r="2.6" fill="#fff" />
    <circle cx="96" cy="60" r="2.6" fill="#fff" />
    <g stroke="#73a5ff" strokeWidth="1.6">
      <line x1="236" y1="112" x2="258" y2="98" />
      <line x1="236" y1="112" x2="258" y2="128" />
    </g>
    <circle cx="236" cy="112" r="6" fill="#73a5ff" />
    <circle cx="258" cy="98" r="5" fill="#3b82f6" />
    <circle cx="258" cy="128" r="5" fill="#3b82f6" />
  </svg>
);

const AdsArt = () => (
  <svg {...svgProps}>
    <circle cx="115" cy="88" r="52" stroke="#3b82f6" strokeWidth="2" opacity="0.5" />
    <circle cx="115" cy="88" r="36" stroke="#3b82f6" strokeWidth="2" opacity="0.75" />
    <circle cx="115" cy="88" r="20" fill="#145bdb" stroke="#73a5ff" strokeWidth="2" />
    <circle cx="115" cy="88" r="6" fill="#fff" />
    <line x1="115" y1="88" x2="172" y2="34" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M160 32 L174 32 L174 46" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="200" y="108" width="16" height="32" rx="2" fill="#3b82f6" opacity="0.45" />
    <rect x="222" y="88" width="16" height="52" rx="2" fill="#3b82f6" opacity="0.65" />
    <rect x="244" y="64" width="16" height="76" rx="2" fill="#3b82f6" opacity="0.85" />
    <rect x="266" y="36" width="16" height="104" rx="2" fill="#145bdb" />
    <line x1="192" y1="140" x2="290" y2="140" stroke="#73a5ff" opacity="0.5" />
  </svg>
);

const SeoArt = () => (
  <svg {...svgProps}>
    <rect x="50" y="20" width="220" height="36" rx="18" fill="#0b1c38" stroke="#3b82f6" strokeWidth="2" />
    <circle cx="76" cy="38" r="8" stroke="#73a5ff" strokeWidth="2.4" />
    <line x1="82" y1="44" x2="89" y2="51" stroke="#73a5ff" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="102" y="34" width="96" height="8" rx="4" fill="#3b82f6" opacity="0.6" />
    <rect x="50" y="72" width="150" height="20" rx="4" fill="#145bdb" opacity="0.55" />
    <rect x="50" y="98" width="130" height="20" rx="4" fill="#3b82f6" opacity="0.25" />
    <rect x="50" y="124" width="110" height="20" rx="4" fill="#3b82f6" opacity="0.15" />
    <circle cx="64" cy="82" r="7" fill="#fff" />
    <text x="64" y="86" textAnchor="middle" fontSize="10" fontWeight="800" fill="#145bdb">1</text>
    <polyline points="215,140 235,120 252,128 272,98 292,82" stroke="#73a5ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="292" cy="82" r="5" fill="#fff" />
  </svg>
);

const WebArt = () => (
  <svg {...svgProps}>
    <rect x="60" y="18" width="200" height="134" rx="10" fill="#0b1c38" stroke="#3b82f6" strokeWidth="2" />
    <line x1="60" y1="42" x2="260" y2="42" stroke="#3b82f6" opacity="0.5" />
    <circle cx="76" cy="30" r="4" fill="#73a5ff" opacity="0.8" />
    <circle cx="90" cy="30" r="4" fill="#73a5ff" opacity="0.6" />
    <circle cx="104" cy="30" r="4" fill="#73a5ff" opacity="0.4" />
    <rect x="76" y="56" width="70" height="8" rx="4" fill="#73a5ff" opacity="0.7" />
    <rect x="76" y="72" width="108" height="6" rx="3" fill="#3b82f6" opacity="0.35" />
    <rect x="76" y="86" width="90" height="6" rx="3" fill="#3b82f6" opacity="0.35" />
    <rect x="76" y="108" width="52" height="22" rx="4" fill="#145bdb" />
    <rect x="190" y="56" width="56" height="74" rx="6" fill="#145bdb" opacity="0.4" />
    <text x="218" y="100" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff" fontFamily="monospace">{"</>"}</text>
  </svg>
);

const BrandArt = () => (
  <svg {...svgProps}>
    <circle cx="125" cy="98" r="38" fill="#145bdb" opacity="0.8" />
    <circle cx="165" cy="98" r="38" fill="#3b82f6" opacity="0.65" />
    <circle cx="145" cy="64" r="38" fill="#73a5ff" opacity="0.55" />
    <rect x="232" y="38" width="52" height="24" rx="4" fill="#145bdb" />
    <rect x="232" y="70" width="52" height="24" rx="4" fill="#3b82f6" />
    <rect x="232" y="102" width="52" height="24" rx="4" fill="#73a5ff" />
    <rect x="38" y="110" width="38" height="38" rx="8" stroke="#73a5ff" strokeWidth="2" />
    <path d="M46 140 L57 118 L68 140" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Content ---------- */
const services = [
  {
    art: SocialArt,
    tag: "SOCIAL",
    title: "Social Media Marketing",
    desc: "Build a loyal community and drive engagement across all social platforms with data-backed content strategies.",
  },
  {
    art: AdsArt,
    tag: "PERFORMANCE",
    title: "Meta & Google Ads",
    desc: "Maximize your ROI with precision-targeted ad campaigns that reach the right audience at the right time.",
  },
  {
    art: SeoArt,
    tag: "ORGANIC",
    title: "SEO Optimization",
    desc: "Dominate search rankings and drive organic traffic with our proven SEO methodologies and keyword strategies.",
  },
  {
    art: WebArt,
    tag: "DIGITAL",
    title: "Website Development",
    desc: "High-performance, conversion-optimized websites designed to turn visitors into paying customers.",
  },
  {
    art: BrandArt,
    tag: "IDENTITY",
    title: "Branding & Creative Design",
    desc: "Memorable brand identities and stunning visuals that set you apart from the competition.",
  },
];

const ServicesSection = () => (
  <section
    id="services"
    className="bg-ink px-6 py-24 font-body md:px-[5vw] md:py-36"
  >
    <div className="mx-auto max-w-[1669px]">
      {/* Eyebrow */}
      <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
        <span className="text-brand-soft">02</span>
        <span className="uppercase text-[#7e8797]">Our services</span>
      </div>

      {/* Heading row */}
      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-heading text-[clamp(1.9rem,5vw,6rem)] font-medium leading-[1] tracking-[-0.055em] text-white"
        >
          <span className="block whitespace-nowrap">Everything you need to</span>
          <span className="block whitespace-nowrap text-brand">grow online.</span>
        </motion.h2>

        <p className="max-w-[320px] text-base leading-[1.6] text-[#8d95a2] lg:pb-3">
          Powerful digital solutions designed to attract customers, increase
          leads, and grow your brand faster.
        </p>
      </div>

      {/* Grid */}
      <div className="mt-16 grid grid-cols-1 border-l border-t border-white/[0.14] sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: "easeOut" }}
            className="group flex flex-col border-b border-r border-white/[0.14] transition-colors duration-300 hover:bg-white/[0.03]"
          >
            {/* Illustration */}
            <div
              className="relative h-[170px] border-b border-white/[0.14] px-6 py-4"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(37,99,235,0.28), transparent 70%), linear-gradient(150deg, #0c2c5b 0%, #071a35 100%)",
              }}
            >
              <span className="absolute right-4 top-4 z-10 text-[8.8px] tracking-[0.13em] text-[#8ba5ca]">
                {s.tag}
              </span>
              <s.art />
            </div>

            {/* Text */}
            <div className="flex flex-1 flex-col justify-end p-[25.6px]">
              <h3 className="font-heading text-[24.8px] font-medium leading-[1.3] tracking-[-0.055em] text-white">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[330px] text-[13.76px] leading-[1.6] text-[#878e99]">
                {s.desc}
              </p>
            </div>
          </motion.article>
        ))}

        {/* CTA cell */}
        <a
          href="#contact"
          className="group flex min-h-[300px] flex-col justify-between border-b border-r border-brand-deep bg-brand-deep p-[25.6px] no-underline transition-colors duration-300 hover:bg-[#1a6bf0]"
        >
          <span className="text-[8.8px] tracking-[0.13em] text-[#c9dcff]">
            LET&rsquo;S TALK
          </span>

          <div>
            <h3 className="font-heading text-[24.8px] font-medium leading-[1.3] tracking-[-0.055em] text-white">
              Get a free consultation
            </h3>
            <span className="mt-4 inline-flex items-center gap-2 text-[13.6px] font-semibold text-white">
              Start a project
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
);

export default ServicesSection;
