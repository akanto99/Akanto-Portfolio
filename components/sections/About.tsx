"use client";

import Image from "next/image";
import CountUp from "react-countup";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { about } from "@/data/about";

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading eyebrow="About" title={about.title} />

        <div className="mt-14 grid grid-cols-1 gap-14 xl:grid-cols-[minmax(0,340px)_1fr] xl:items-start">
          <Reveal className="order-2 xl:order-1">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <Image
                src="/aka.png"
                alt="Portrait of Md. Nahid Hassan Akanto"
                fill
                sizes="(max-width: 1200px) 80vw, 320px"
                className="object-cover object-top grayscale transition-all duration-700 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
            </div>
          </Reveal>

          <div className="order-1 flex flex-col gap-10 xl:order-2">
            <Reveal className="flex flex-col gap-5">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="leading-relaxed text-white/70">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-2">
                {about.info.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-white/50">{item.label}</span>
                    <span className="font-medium text-white">{item.value}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-mono text-3xl font-bold text-white xl:text-4xl">
                      <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                      {stat.suffix}
                    </span>
                    <span className="text-sm leading-snug text-white/50">{stat.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
