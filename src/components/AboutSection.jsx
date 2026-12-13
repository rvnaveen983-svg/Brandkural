"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  }),
};

// Free-to-use photo (Pexels). To use your own: put it in /public and set IMAGE_SRC="/your-photo.jpg"
const IMAGE_SRC =
  "https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1600";

const sideStats = [
  { value: "120+", label: "Happy Clients" },
  { value: "98%", label: "Client Retention" },
];

const AboutSection = () => (
  <section
    id="about"
    className="bg-paper px-6 py-24 font-body md:px-[5vw] md:py-36"
  >
    <div className="mx-auto max-w-[1669px]">
      {/* Eyebrow */}
      <div className="flex items-center gap-4 text-[11.5px] font-semibold tracking-[0.16em]">
        <span className="text-brand-deep">01</span>
        <span className="uppercase text-[#656c78]">About BrandKural</span>
      </div>

      {/* Heading + copy */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.66fr_1fr] lg:gap-[8vw]">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="font-heading text-[clamp(2.6rem,5.9vw,6.8rem)] font-medium leading-[0.95] tracking-[-0.055em] text-ink"
        >
          A results-driven
          <br />
          <span className="text-brand">digital marketing agency.</span>
        </motion.h2>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          custom={0.15}
          className="pt-1 lg:pt-4"
        >
          <p className="text-[clamp(1.2rem,1.5vw,1.4rem)] leading-[1.45] tracking-[-0.02em] text-ink">
            We help businesses generate high-quality leads, increase brand
            visibility, and boost revenue through data-driven strategies.
          </p>

          <p className="py-6 text-base leading-7 text-[#646b76]">
            Our team combines creativity with analytics to deliver measurable
            growth.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-[10px] border-b border-ink pb-2 text-[13.6px] font-semibold text-ink no-underline"
          >
            Get free consultation
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>

      {/* Showcase panel */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-20 grid min-h-[520px] overflow-hidden bg-navy-2 md:mt-28 lg:h-[620px] lg:grid-cols-[2.125fr_1fr]"
      >
        {/* Left: photo + stats */}
        <div className="relative min-h-[320px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMAGE_SRC}
            alt="BrandKural team planning digital marketing strategy"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(6,22,45,0.92) 0%, rgba(6,22,45,0.45) 45%, rgba(6,22,45,0.15) 100%)",
            }}
          />

          <div className="absolute bottom-8 left-8 flex gap-12 md:bottom-10 md:left-12 md:gap-16">
            {sideStats.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-[clamp(2.4rem,4vw,4rem)] font-medium leading-none tracking-[-0.06em] text-white">
                  {s.value}
                </p>
                <p className="mt-3 text-[10px] uppercase tracking-[0.17em] text-white/75">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: big number */}
        <div
          className="flex min-h-[320px] flex-col p-8 md:p-14"
          style={{
            backgroundImage:
              "linear-gradient(152deg, rgb(12,44,91) 8.5%, rgb(7,26,53) 66.6%)",
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.17em] text-[#8ba5ca]">
            Projects delivered
          </p>

          <div className="mt-auto">
            <p className="font-heading text-[clamp(5rem,11vw,12rem)] font-medium leading-[0.9] tracking-[-0.08em] text-[#4389ff]">
              250+
            </p>
            <p className="mt-4 text-[18px] leading-[1.5] text-[#cbd8eb]">
              brands grown with
              <br />
              data-driven strategies.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
