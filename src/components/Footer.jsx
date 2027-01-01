import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";

const EMAIL = "brandkuralinfo@gmail.com";
const PHONE_DISPLAY = "+91 6382700550";
const PHONE_LINK = "tel:+916382700550";

// "/#section" links work from every page (home, /classes, /clients)
const columns = [
  {
    title: "Digital Marketing",
    links: [
      { label: "Social Media Marketing", href: "/#services" },
      { label: "Meta & Google Ads", href: "/#services" },
      { label: "SEO Optimization", href: "/#services" },
    ],
  },
  {
    title: "Web & Branding",
    links: [
      { label: "Website Development", href: "/#services" },
      { label: "Branding & Creative Design", href: "/#services" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "About", href: "/#about" },
      { label: "Services", href: "/#services" },
      { label: "Why us", href: "/#why-us" },
      { label: "Clients", href: "/clients" },
      { label: "Classes", href: "/classes" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

const linkClass =
  "text-[15px] text-[#cbd8eb] no-underline transition-colors duration-200 hover:text-white";

const Footer = () => {
  const whatsappUrl = `https://wa.me/916382700550?text=${encodeURIComponent(
    "Hi, I'd like to know more about your services!"
  )}`;

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.14] bg-ink px-6 font-body text-white md:px-[5vw]">
      <div className="mx-auto max-w-[1669px]">
        {/* Centered heading + tagline */}
        <div className="pb-16 pt-20 text-center md:pb-20 md:pt-24">
          <h2 className="mx-auto font-heading text-[clamp(2.2rem,4.6vw,5rem)] font-medium leading-[1] tracking-[-0.055em] text-white">
            Helping businesses
            <br />
            <span className="text-brand">scale through marketing.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-[520px] text-sm leading-7 text-[#8d95a2] md:text-base">
            Helping businesses scale through powerful digital marketing
            strategies.
          </p>
        </div>

        {/* Main footer grid */}
        <div className="grid gap-12 border-t border-white/[0.14] py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand + contact */}
          <div>
            <a href="/" className="inline-flex items-center gap-3 no-underline">
              <BrandLogo size={52} />
              <span className="font-heading text-[24px] font-extrabold tracking-[-0.04em] text-white">
                BrandKural
                <sup className="ml-0.5 text-[8px] font-bold text-[#8a96a8]">®</sup>
              </span>
            </a>

            <ul className="mt-8 list-none space-y-4">
              <li>
                <a
                  href={PHONE_LINK}
                  className="flex items-center gap-3 text-[15px] font-semibold text-white no-underline"
                >
                  <Phone size={17} className="shrink-0 text-[#4f91ff]" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 break-all text-[15px] font-semibold text-white no-underline"
                >
                  <Mail size={17} className="shrink-0 text-[#4f91ff]" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[15px] font-semibold text-white no-underline"
                >
                  <MessageCircle size={17} className="shrink-0 text-[#4f91ff]" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-white">
                {col.title}
              </h4>
              <ul className="mt-6 list-none space-y-4">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.14] py-6 text-xs text-[#7e8797] sm:flex-row">
          <p>© {new Date().getFullYear()} BrandKural. All rights reserved.</p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.12em] text-[#abb6c7] no-underline transition-colors duration-200 hover:text-white"
          >
            Back to top
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
