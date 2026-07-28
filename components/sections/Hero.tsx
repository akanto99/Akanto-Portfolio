"use client";

import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import AnimatedBackground from "@/components/shared/AnimatedBackground";
import AnimatedPhoto from "@/components/shared/AnimatedPhoto";
import { socialLinks } from "@/data/socials";
import { hero } from "@/data/hero";
import { siteConfig } from "@/lib/site-config";
import { staggerContainer, fadeUp } from "@/lib/motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-20 items-center pb-16 pt-32"
    >
      <AnimatedBackground />

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.12, 0.1)}
          className="grid grid-cols-1 items-center gap-16 xl:grid-cols-[1.05fr_0.95fr] xl:gap-12"
        >
          <div className="order-2 flex flex-col gap-5 text-center xl:order-1 xl:text-left">
            <motion.div
              variants={fadeUp}
              className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-white/60 xl:mx-0"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {hero.badge}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.1] text-white sm:text-5xl xl:text-6xl"
            >
              {hero.name}
            </motion.h1>

            <motion.span
              variants={fadeUp}
              className="font-mono text-base uppercase tracking-[0.15em] text-accent sm:text-lg"
            >
              {hero.title}
            </motion.span>

            <motion.p variants={fadeUp} className="max-w-xl text-lg text-white/70 xl:max-w-none">
              {hero.headline}
            </motion.p>

            <motion.p variants={fadeUp} className="max-w-xl text-base text-white/50 xl:max-w-none">
              {hero.intro}
            </motion.p>

            <motion.ul
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-x-3 gap-y-2 xl:justify-start"
            >
              {hero.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/60"
                >
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeUp}
              className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center xl:justify-start"
            >
              <Button asChild size="lg">
                <a href={siteConfig.resumeUrl} download>
                  <span>Download Resume</span>
                  <FiDownload className="text-lg" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#projects">View Projects</a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-2 flex items-center justify-center gap-6 xl:justify-start"
            >
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all hover:border-accent hover:text-accent"
                >
                  {item.icon}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} className="order-1 flex justify-center xl:order-2">
            <AnimatedPhoto />
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          aria-label="Scroll to explore"
          className="mx-auto mt-16 flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-accent"
        >
          Scroll to explore
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </Container>
    </section>
  );
};

export default Hero;
