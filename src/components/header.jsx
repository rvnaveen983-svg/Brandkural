import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

// Placeholder brand names. Replace with your real client / partner names (or logo images) anytime.
const brands = [
  "Meta",
  "Google Ads",
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
  "WhatsApp",
  "Google Search",
];

const HeroSection = () => (
  <section
    id="home"
    className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy px-6 font-body md:px-[5vw]"
  >
    {/* Background image (file: /public/hero.jpg).
        Wrapper is 110% wide and anchored left, so the picture shifts slightly to the right.
        To move it more: raise w-[110%] (e.g. w-[115%]). To move it back: lower it to w-full. */}
    <div className="absolute inset-y-0 left-0 w-[110%]">
      <Image
        src="/hero.jpg"
        alt="brandkural"
        fill
        priority
        sizes="110vw"
        className="object-cover object-[60%_75%] text-transparent"
      />
    </div>

    {/* Readability overlays */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(90deg, rgba(6,22,45,0.88) 0%, rgba(6,22,45,0.6) 42%, rgba(6,22,45,0.12) 100%)",
      }}
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(to top, rgba(6,22,45,0.92) 0%, rgba(6,22,45,0) 38%)",
      }}
    />

    {/* Marquee animation (self-contained) */}
    <style>{`
      @keyframes bk-marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      .bk-marquee-track { animation: bk-marquee 32s linear infinite; }
      @media (prefers-reduced-motion: reduce) {
        .bk-marquee-track { animation: none; }
      }
    `}</style>

    <div className="relative z-10 mx-auto flex w-full max-w-[1669px] flex-1 flex-col justify-center pb-16 pt-36">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a9bddb]">
        Results-driven digital marketing
      </p>

      <h1 className="mt-6 max-w-[1000px] font-heading text-[clamp(2.4rem,5.2vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
        We scale your business with{" "}
        <span className="text-brand">powerful digital marketing.</span>
      </h1>

      <p className="mt-8 max-w-[560px] text-base leading-[1.7] text-[#c3cedd] md:text-lg">
        From strategy to execution, we help brands grow, generate quality leads
        and dominate online with performance-focused marketing.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="#contact"
          className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] bg-brand-deep px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1a6bf0]"
        >
          Get free consultation
          <ArrowRight size={18} />
        </a>

        <a
          href="https://wa.me/916382700550"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] border border-white/25 px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-white/10"
        >
          <MessageCircle size={17} />
          Chat on WhatsApp
        </a>
      </div>
    </div>

    {/* Brand marquee (not clickable) */}
    <div className="relative z-10 mx-auto w-full max-w-[1669px] select-none border-t border-white/[0.18] py-8">
      <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9fb0c8]">
        Platforms we work with
      </p>

      <div
        className="pointer-events-none overflow-hidden"
        aria-hidden="true"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div className="bk-marquee-track flex w-max items-center">
          {[...brands, ...brands].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="mr-16 whitespace-nowrap font-heading text-[clamp(1.1rem,1.7vw,1.6rem)] font-semibold tracking-[-0.03em] text-white/60 md:mr-24"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
