import {
  ArrowRight,
  Check,
  Mail,
  Megaphone,
  MessageCircle,
  Search,
  Share2,
  Target,
} from "lucide-react";

export const metadata = {
  title: "Digital Marketing Classes | BrandKural",
  description:
    "Learn Meta Ads, Google Ads, SEO and Social Media Marketing in one course for ₹2,000 at BrandKural.",
};

const PRICE = "₹2,000";
const EMAIL = "brandkuralinfo@gmail.com";

const whatsappUrl = `https://wa.me/916382700550?text=${encodeURIComponent(
  "Hi, I'm interested in the Digital Marketing classes (₹2,000). Please share the details."
)}`;

const modules = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    sub: "Facebook & Instagram",
    topics: [
      "Ad account and Business Manager setup",
      "Audience targeting and custom audiences",
      "Ad creatives, copy and formats",
      "Budgets, testing and optimisation",
      "Reading reports and improving results",
    ],
  },
  {
    icon: Target,
    title: "Google Ads",
    sub: "Search advertising",
    topics: [
      "Search campaign setup",
      "Keyword research and match types",
      "Writing high-converting ads",
      "Bidding and budget control",
      "Conversion tracking and reporting",
    ],
  },
  {
    icon: Search,
    title: "SEO",
    sub: "Search engine optimisation",
    topics: [
      "How search engines work",
      "Keyword research",
      "On-page SEO essentials",
      "Technical SEO basics",
      "Content, backlinks and rank tracking",
    ],
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    sub: "Organic growth",
    topics: [
      "Platform strategy for your business",
      "Content planning and calendar",
      "Reels and short-form basics",
      "Engagement and community building",
      "Analytics and brand consistency",
    ],
  },
];

export default function ClassesPage() {
  return (
    <div id="home" className="font-body">
      {/* Hero */}
      <section
        className="relative bg-navy px-6 pb-20 pt-40 md:px-[5vw] md:pb-28 md:pt-48"
        style={{
          backgroundImage:
            "radial-gradient(circle 900px at 80% 10%, rgba(37,99,235,0.2), transparent 60%)",
        }}
      >
        <div className="mx-auto max-w-[1669px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ba5ca]">
            BrandKural Classes
          </p>

          <h1 className="mt-6 max-w-[1000px] font-heading text-[clamp(2.2rem,5.2vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
            Learn digital marketing.{" "}
            <span className="text-brand">All four skills for {PRICE}.</span>
          </h1>

          <p className="mt-8 max-w-[580px] text-base leading-[1.7] text-[#aeb9c9] md:text-lg">
            Meta Ads, Google Ads, SEO and Social Media Marketing, taught by a
            working digital marketing team, in one affordable course.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] bg-brand-deep px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1a6bf0]"
            >
              <MessageCircle size={18} />
              Enroll on WhatsApp
            </a>

            <a
              href="#syllabus"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] border border-white/25 px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-white/10"
            >
              View what you&rsquo;ll learn
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section
        id="syllabus"
        className="bg-paper px-6 py-24 md:px-[5vw] md:py-32"
      >
        <div className="mx-auto max-w-[1669px]">
          <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
            <span className="text-brand-deep">01</span>
            <span className="uppercase text-[#656c78]">What you&rsquo;ll learn</span>
          </div>

          <h2 className="mt-10 font-heading text-[clamp(2rem,4.8vw,5.2rem)] font-medium leading-[1] tracking-[-0.055em] text-ink">
            Four modules. <span className="text-brand">One course.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-[#dce0e6] sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
            {modules.map((m, i) => (
              <article
                key={m.title}
                className="flex flex-col border-b border-r border-[#dce0e6] bg-white p-8"
              >
                <div className="flex items-start justify-between">
                  <m.icon size={26} strokeWidth={1.6} className="text-brand-deep" />
                  <span className="text-[10.7px] text-[#9298a2]">0{i + 1}</span>
                </div>

                <h3 className="mt-10 font-heading text-[clamp(1.5rem,2vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.05em] text-ink">
                  {m.title}
                </h3>
                <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[#7d8aa3]">
                  {m.sub}
                </p>

                <ul className="mt-7 list-none space-y-3">
                  {m.topics.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-[14px] leading-[1.5] text-[#4d5562]"
                    >
                      <Check size={16} className="mt-[3px] shrink-0 text-brand-deep" />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Price / Enroll */}
      <section className="bg-ink px-6 py-24 md:px-[5vw] md:py-32">
        <div className="mx-auto grid max-w-[1669px] items-center gap-14 lg:grid-cols-2 lg:gap-[6vw]">
          <div>
            <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
              <span className="text-brand-soft">02</span>
              <span className="uppercase text-[#7e8797]">Enroll</span>
            </div>

            <h2 className="mt-10 font-heading text-[clamp(2rem,4.8vw,5.2rem)] font-medium leading-[1] tracking-[-0.055em] text-white">
              Everything for
              <br />
              <span className="text-brand">{PRICE}.</span>
            </h2>

            <p className="mt-8 max-w-[480px] text-base leading-[1.7] text-[#aeb9c9]">
              Message us on WhatsApp to confirm your seat. We&rsquo;ll share the
              batch timings, mode of classes and everything else you need to
              know.
            </p>
          </div>

          <div
            className="rounded-[4px] border border-white/[0.14] p-8 md:p-10"
            style={{
              backgroundImage:
                "linear-gradient(152deg, rgb(12,44,91) 8.5%, rgb(7,26,53) 66.6%)",
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.17em] text-[#8ba5ca]">
              Complete course
            </p>

            <p className="mt-3 font-heading text-[clamp(3.5rem,7vw,6rem)] font-medium leading-none tracking-[-0.06em] text-white">
              {PRICE}
            </p>

            <ul className="mt-8 list-none space-y-3 border-t border-white/[0.14] pt-8">
              {modules.map((m) => (
                <li
                  key={m.title}
                  className="flex items-center gap-3 text-[15px] text-white"
                >
                  <Check size={18} className="shrink-0 text-[#4f91ff]" />
                  {m.title}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-3 rounded-[3px] bg-brand-deep px-6 text-[13.6px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1a6bf0]"
              >
                <MessageCircle size={17} />
                Enroll on WhatsApp
              </a>

              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                  "Digital Marketing Classes enquiry"
                )}`}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-3 rounded-[3px] border border-white/[0.24] bg-white/[0.04] px-6 text-[13.6px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-white/[0.1]"
              >
                <Mail size={17} />
                Email us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
