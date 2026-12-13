/* ---------- Industry illustrations (inline SVG, brand blue) ---------- */
const svgProps = {
  viewBox: "0 0 280 170",
  className: "h-full w-full",
  preserveAspectRatio: "xMidYMid meet",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
};

const RealEstateArt = () => (
  <svg {...svgProps}>
    <rect x="50" y="36" width="76" height="114" rx="3" fill="#145bdb" />
    {[64, 86, 108].map((y) =>
      [62, 88].map((x) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="16" height="16" rx="2" fill="#fff" opacity="0.85" />
      ))
    )}
    <rect x="134" y="72" width="50" height="78" rx="3" fill="#5b93ff" />
    <path d="M194 98 L226 68 L258 98Z" fill="#0c2c5b" />
    <rect x="202" y="98" width="48" height="52" fill="#93b8ff" />
    <rect x="220" y="120" width="12" height="30" rx="2" fill="#145bdb" />
    <line x1="30" y1="150" x2="262" y2="150" stroke="#93b8ff" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const AutomationArt = () => (
  <svg {...svgProps}>
    <line x1="140" y1="42" x2="140" y2="26" stroke="#0c2c5b" strokeWidth="4" strokeLinecap="round" />
    <circle cx="140" cy="22" r="6" fill="#0c2c5b" />
    <rect x="100" y="42" width="80" height="64" rx="14" fill="#145bdb" />
    <circle cx="124" cy="70" r="8" fill="#fff" />
    <circle cx="156" cy="70" r="8" fill="#fff" />
    <rect x="124" y="88" width="32" height="6" rx="3" fill="#93b8ff" />
    <rect x="112" y="112" width="56" height="40" rx="10" fill="#5b93ff" />
    <circle cx="218" cy="58" r="18" stroke="#3b82f6" strokeWidth="8" strokeDasharray="7 6" />
    <circle cx="218" cy="58" r="7" fill="#dbe7ff" />
    <circle cx="62" cy="124" r="14" stroke="#93b8ff" strokeWidth="7" strokeDasharray="6 5" />
    <circle cx="62" cy="124" r="5" fill="#dbe7ff" />
  </svg>
);

const EdTechArt = () => (
  <svg {...svgProps}>
    <path d="M140 34 L204 58 L140 82 L76 58Z" fill="#145bdb" />
    <path d="M106 74 V98 Q140 116 174 98 V74 L140 86Z" fill="#0c2c5b" />
    <line x1="204" y1="58" x2="204" y2="92" stroke="#93b8ff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="204" cy="97" r="5" fill="#93b8ff" />
    <rect x="86" y="124" width="108" height="28" rx="4" fill="#5b93ff" />
    <rect x="96" y="134" width="60" height="5" rx="2.5" fill="#dbe7ff" />
    <rect x="96" y="143" width="40" height="5" rx="2.5" fill="#dbe7ff" opacity="0.7" />
  </svg>
);

const RestaurantArt = () => (
  <svg {...svgProps}>
    <circle cx="140" cy="86" r="46" fill="#fff" stroke="#93b8ff" strokeWidth="4" />
    <circle cx="140" cy="86" r="30" fill="#dbe7ff" />
    <circle cx="130" cy="82" r="8" fill="#145bdb" />
    <circle cx="152" cy="90" r="6" fill="#3b82f6" />
    <circle cx="140" cy="100" r="5" fill="#5b93ff" />
    <path d="M62 40 V68 M71 40 V68 M80 40 V68 M62 68 Q71 82 80 68 M71 78 V136" stroke="#145bdb" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M214 40 Q230 58 216 86 V136" stroke="#145bdb" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HealthcareArt = () => (
  <svg {...svgProps}>
    <rect x="100" y="24" width="80" height="80" rx="16" fill="#145bdb" />
    <rect x="134" y="40" width="12" height="48" rx="2" fill="#fff" />
    <rect x="116" y="58" width="48" height="12" rx="2" fill="#fff" />
    <polyline points="40,138 98,138 114,120 130,156 148,128 164,138 240,138" stroke="#3b82f6" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EcommerceArt = () => (
  <svg {...svgProps}>
    <path d="M96 66 H184 L192 148 H88Z" fill="#145bdb" />
    <path d="M118 66 V54 Q140 30 162 54 V66" stroke="#0c2c5b" strokeWidth="5" strokeLinecap="round" />
    <circle cx="206" cy="48" r="20" fill="#5b93ff" />
    <text x="206" y="55" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">%</text>
    <rect x="44" y="118" width="36" height="30" rx="3" fill="#93b8ff" />
    <line x1="44" y1="130" x2="80" y2="130" stroke="#fff" strokeWidth="3" opacity="0.8" />
  </svg>
);

const FitnessArt = () => (
  <svg {...svgProps}>
    <rect x="58" y="56" width="20" height="62" rx="5" fill="#145bdb" />
    <rect x="82" y="68" width="14" height="38" rx="3" fill="#5b93ff" />
    <rect x="96" y="83" width="88" height="8" rx="4" fill="#0c2c5b" />
    <rect x="184" y="68" width="14" height="38" rx="3" fill="#5b93ff" />
    <rect x="202" y="56" width="20" height="62" rx="5" fill="#145bdb" />
    <polyline points="60,140 96,140 108,128 122,150 136,134 150,140 220,140" stroke="#93b8ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TravelArt = () => (
  <svg {...svgProps}>
    <path d="M140 28 C112 28 100 50 100 68 C100 96 140 130 140 130 C140 130 180 96 180 68 C180 50 168 28 140 28Z" fill="#145bdb" />
    <circle cx="140" cy="68" r="16" fill="#fff" />
    <path d="M52 140 Q140 168 228 128" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 7" />
    <path d="M214 120 L246 108 L226 134Z" fill="#5b93ff" />
  </svg>
);

const FashionArt = () => (
  <svg {...svgProps}>
    <path d="M108 38 L84 56 L98 78 L110 70 V146 H170 V70 L182 78 L196 56 L172 38 Q140 62 108 38Z" fill="#145bdb" />
    <path d="M116 40 Q140 68 164 40" stroke="#dbe7ff" strokeWidth="4" strokeLinecap="round" />
    <rect x="124" y="96" width="32" height="6" rx="3" fill="#93b8ff" />
    <rect x="124" y="108" width="22" height="6" rx="3" fill="#93b8ff" opacity="0.7" />
  </svg>
);

const FinanceArt = () => (
  <svg {...svgProps}>
    <path d="M140 26 L192 46 V88 Q192 126 140 148 Q88 126 88 88 V46Z" fill="#145bdb" />
    <path d="M116 88 L134 106 L166 72" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="230" cy="52" r="16" fill="#5b93ff" />
    <circle cx="50" cy="118" r="12" fill="#93b8ff" />
  </svg>
);

/* ---------- Content ---------- */
const rowOne = [
  { name: "Real Estate", art: RealEstateArt },
  { name: "Automation", art: AutomationArt },
  { name: "EdTech", art: EdTechArt },
  { name: "Restaurants", art: RestaurantArt },
  { name: "Healthcare", art: HealthcareArt },
];

const rowTwo = [
  { name: "E-commerce", art: EcommerceArt },
  { name: "Fitness & Wellness", art: FitnessArt },
  { name: "Travel & Hospitality", art: TravelArt },
  { name: "Fashion & Retail", art: FashionArt },
  { name: "Finance & Insurance", art: FinanceArt },
];

const IndustryCard = ({ item }) => (
  <div className="mr-6 w-[250px] shrink-0 border border-[#dce0e6] bg-white md:w-[290px]">
    <div
      className="h-[160px] border-b border-[#dce0e6] px-5 py-4 md:h-[175px]"
      style={{ background: "linear-gradient(150deg, #eef4ff 0%, #dbe7ff 100%)" }}
    >
      <item.art />
    </div>
    <div className="p-5">
      <p className="text-[10px] uppercase tracking-[0.15em] text-[#7d8aa3]">
        Industry
      </p>
      <h3 className="mt-2 font-heading text-[22px] font-medium tracking-[-0.04em] text-ink">
        {item.name}
      </h3>
    </div>
  </div>
);

// Track is 4 repeats; animating -50% gives a seamless endless loop
const Marquee = ({ items, reverse = false }) => {
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div
      className="pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div className={`flex w-max ${reverse ? "ind-track-rev" : "ind-track"}`}>
        {loop.map((item, i) => (
          <IndustryCard key={`${item.name}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
};

const IndustriesSection = () => (
  <section
    id="industries"
    className="overflow-hidden bg-paper py-24 font-body md:py-36"
  >
    <style>{`
      @keyframes ind-scroll {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      .ind-track { animation: ind-scroll 90s linear infinite; }
      .ind-track-rev { animation: ind-scroll 90s linear infinite reverse; }
      @media (prefers-reduced-motion: reduce) {
        .ind-track, .ind-track-rev { animation: none; }
      }
    `}</style>

    <div className="px-6 md:px-[5vw]">
      <div className="mx-auto max-w-[1669px]">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
          <span className="block h-[7px] w-[7px] rounded-full bg-brand-deep" />
          <span className="uppercase text-[#656c78]">Industries</span>
        </div>

        <h2 className="mt-12 whitespace-nowrap font-heading text-[clamp(1.9rem,5.9vw,6.8rem)] font-medium leading-[1] tracking-[-0.055em] text-ink">
          Industries We <span className="text-brand">Empower</span>
        </h2>

        <p className="mt-6 max-w-[520px] text-base leading-[1.65] text-[#646b76]">
          From property to payments, we build growth strategies tailored to the
          way your industry sells.
        </p>
      </div>
    </div>

    {/* Moving rows (not clickable) */}
    <div className="mt-16 space-y-6 md:mt-20">
      <Marquee items={rowOne} />
      <Marquee items={rowTwo} reverse />
    </div>

    {/* Accessible text for screen readers */}
    <ul className="sr-only">
      {[...rowOne, ...rowTwo].map((i) => (
        <li key={i.name}>{i.name}</li>
      ))}
    </ul>
  </section>
);

export default IndustriesSection;
