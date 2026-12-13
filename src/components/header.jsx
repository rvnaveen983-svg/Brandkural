import { ArrowRight, MessageCircle } from "lucide-react";

const stats = [
  { value: "250+", label: "Projects delivered" },
  { value: "120+", label: "Happy clients" },
  { value: "98%", label: "Client retention" },
];

const HeroSection = () => (
  <section
    id="home"
    className="relative flex min-h-[100svh] flex-col bg-navy px-6 font-body md:px-[5vw]"
    style={{
      backgroundImage:
        "radial-gradient(circle 900px at 80% 20%, rgba(37,99,235,0.18), transparent 60%)",
    }}
  >
    <div className="mx-auto flex w-full max-w-[1669px] flex-1 flex-col justify-center pb-16 pt-36">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ba5ca]">
        Results-driven digital marketing
      </p>

      <h1 className="mt-6 max-w-[1000px] font-heading text-[clamp(2.4rem,5.2vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
        We scale your business with{" "}
        <span className="text-brand">powerful digital marketing.</span>
      </h1>

      <p className="mt-8 max-w-[560px] text-base leading-[1.7] text-[#aeb9c9] md:text-lg">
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

    {/* Stats strip */}
    <div className="mx-auto w-full max-w-[1669px] border-t border-white/[0.14]">
      <dl className="grid grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-6 md:py-8 ${i > 0 ? "border-l border-white/[0.14] pl-5 md:pl-10" : ""}`}
          >
            <dt className="font-heading text-[clamp(1.5rem,3vw,2.75rem)] font-medium leading-none tracking-[-0.04em] text-white">
              {s.value}
            </dt>
            <dd className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#8ba5ca]">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HeroSection;
