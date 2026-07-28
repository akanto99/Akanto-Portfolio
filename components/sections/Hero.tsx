"use client";

import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import AnimatedBackground from "@/components/shared/AnimatedBackground";
import { socialLinks } from "@/data/socials";
import { hero } from "@/data/hero";
import { siteConfig } from "@/lib/site-config";
import { staggerContainer, fadeUp } from "@/lib/motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-20 items-center pt-20"
    >
      <AnimatedBackground />

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer(0.12, 0.1)}
          className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-sm uppercase tracking-[0.2em] text-accent"
          >
            {hero.greeting}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl xl:text-6xl"
          >
            {hero.name}
          </motion.h1>

          <motion.p variants={fadeUp} className="max-w-xl text-lg text-white/60">
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex flex-col items-center gap-4 sm:flex-row"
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

          <motion.div variants={fadeUp} className="mt-6 flex items-center gap-6">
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
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
