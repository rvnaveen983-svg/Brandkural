import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import BrandLogo from "./BrandLogo";

const EMAIL = "brandkural1109@gmail.com";

const Footer = () => {
  const whatsappUrl = `https://wa.me/916382700550?text=${encodeURIComponent(
    "Hi, I'd like to know more about your services!"
  )}`;

  const links = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#why-us", label: "Why us" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.14] bg-ink px-6 font-body text-white md:px-[5vw]">
      <div className="mx-auto max-w-[1669px]">
        {/* Top row: logo + back to top */}
        <div className="flex items-center justify-between pt-14 md:pt-16">
          <a href="#home" className="flex items-center gap-3 no-underline">
            <BrandLogo size={38} />
            <span className="font-heading text-[18.4px] font-extrabold tracking-[-0.04em] text-white">
              BrandKural
              <sup className="ml-0.5 text-[7px] font-bold text-[#8a96a8]">®</sup>
            </span>
          </a>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#abb6c7] no-underline transition-colors duration-200 hover:text-white"
          >
            Back to top
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Centered heading + tagline */}
        <div className="pb-20 pt-16 text-center md:pb-24 md:pt-20">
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

        {/* Columns: Explore + Connect */}
        <div className="flex flex-col items-center gap-12 border-t border-white/[0.14] py-12 sm:flex-row sm:items-start sm:justify-center sm:gap-24 md:gap-40">
          <div className="text-center sm:text-left">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#7e8797]">
              Explore
            </h4>
            <ul className="list-none space-y-3 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[#cbd8eb] no-underline transition-colors duration-200 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#7e8797]">
              Connect
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-center gap-3 text-[#cbd8eb] no-underline transition-colors duration-200 hover:text-white sm:justify-start"
              >
                <Mail size={16} className="shrink-0 text-[#4f91ff]" />
                {EMAIL}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 text-[#cbd8eb] no-underline transition-colors duration-200 hover:text-white sm:justify-start"
              >
                <MessageCircle size={16} className="shrink-0 text-[#4f91ff]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.14] py-6 text-center text-xs text-[#7e8797]">
          © {new Date().getFullYear()} BrandKural. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
