import { ArrowRight, MessageCircle, Quote } from "lucide-react";
import { clients } from "@/data/clients";

export const metadata = {
  title: "Our Clients | BrandKural",
  description:
    "Brands that trust BrandKural for digital marketing: social media, ads, SEO, websites and branding.",
};

const stats = [
  { value: "250+", label: "Projects delivered" },
  { value: "120+", label: "Happy clients" },
  { value: "98%", label: "Client retention" },
];

const whatsappUrl = "https://wa.me/916382700550";

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function ClientsPage() {
  const testimonials = clients.filter((c) => c.quote);

  return (
    <div id="home" className="font-body">
      {/* Hero */}
      <section
        className="bg-navy px-6 pb-16 pt-40 md:px-[5vw] md:pb-24 md:pt-48"
        style={{
          backgroundImage:
            "radial-gradient(circle 900px at 80% 10%, rgba(37,99,235,0.2), transparent 60%)",
        }}
      >
        <div className="mx-auto max-w-[1669px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ba5ca]">
            Our clients
          </p>

          <h1 className="mt-6 max-w-[1000px] font-heading text-[clamp(2.2rem,5.2vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-white">
            Brands we&rsquo;ve helped{" "}
            <span className="text-brand">grow online.</span>
          </h1>

          <p className="mt-8 max-w-[580px] text-base leading-[1.7] text-[#aeb9c9] md:text-lg">
            Businesses across industries trust BrandKural to grow their reach,
            leads and revenue with performance-focused digital marketing.
          </p>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 max-w-[1669px] border-t border-white/[0.14]">
          <dl className="grid grid-cols-3">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 md:py-8 ${
                  i > 0 ? "border-l border-white/[0.14] pl-5 md:pl-10" : ""
                }`}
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

      {/* Client grid */}
      <section className="bg-paper px-6 py-24 md:px-[5vw] md:py-32">
        <div className="mx-auto max-w-[1669px]">
          <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
            <span className="text-brand-deep">01</span>
            <span className="uppercase text-[#656c78]">Trusted by</span>
          </div>

          <h2 className="mt-10 font-heading text-[clamp(2rem,4.8vw,5.2rem)] font-medium leading-[1] tracking-[-0.055em] text-ink">
            Our client <span className="text-brand">family.</span>
          </h2>

          {clients.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 border-l border-t border-[#dce0e6] sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
              {clients.map((c) => (
                <article
                  key={c.name}
                  className="flex flex-col border-b border-r border-[#dce0e6] bg-white"
                >
                  <div
                    className="flex h-[150px] items-center justify-center border-b border-[#dce0e6] px-8"
                    style={{
                      background:
                        "linear-gradient(150deg, #eef4ff 0%, #dbe7ff 100%)",
                    }}
                  >
                    {c.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.logo}
                        alt={`${c.name} logo`}
                        className="max-h-[90px] max-w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="font-heading text-[44px] font-medium tracking-[-0.05em] text-brand-deep">
                        {initials(c.name)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-[22px] font-medium tracking-[-0.04em] text-ink">
                      {c.name}
                    </h3>
                    {c.industry && (
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#7d8aa3]">
                        {c.industry}
                      </p>
                    )}
                    {c.result && (
                      <p className="mt-5 border-t border-[#dce0e6] pt-4 text-[14px] font-semibold text-brand-deep">
                        {c.result}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-14 border border-dashed border-[#c7d3e6] bg-white px-8 py-16 text-center md:mt-20">
              <p className="font-heading text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.04em] text-ink">
                Our client showcase is on its way.
              </p>
              <p className="mx-auto mt-3 max-w-[480px] text-[15px] leading-[1.7] text-[#646b76]">
                We&rsquo;re getting our clients&rsquo; stories ready to share.
                Want to see how we can grow your brand? Let&rsquo;s talk.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials (only shows when clients have quotes) */}
      {testimonials.length > 0 && (
        <section className="bg-white px-6 py-24 md:px-[5vw] md:py-32">
          <div className="mx-auto max-w-[1669px]">
            <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
              <span className="text-brand-deep">02</span>
              <span className="uppercase text-[#656c78]">What clients say</span>
            </div>

            <div className="mt-12 grid grid-cols-1 border-l border-t border-[#dce0e6] md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((c) => (
                <figure
                  key={c.name}
                  className="flex flex-col justify-between border-b border-r border-[#dce0e6] p-8"
                >
                  <div>
                    <Quote size={26} strokeWidth={1.6} className="text-brand-deep" />
                    <blockquote className="mt-6 text-[17px] leading-[1.6] tracking-[-0.01em] text-ink">
                      {c.quote}
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 text-[13px] text-[#646b76]">
                    <span className="font-semibold text-ink">{c.author || c.name}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-ink px-6 py-24 md:px-[5vw] md:py-32">
        <div className="mx-auto flex max-w-[1669px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[800px] font-heading text-[clamp(2rem,4.8vw,5.2rem)] font-medium leading-[1] tracking-[-0.055em] text-white">
            Want to be our next{" "}
            <span className="text-brand">success story?</span>
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="/#contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] bg-brand-deep px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1a6bf0]"
            >
              Get free consultation
              <ArrowRight size={18} />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[4px] border border-white/25 px-7 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-white/10"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
