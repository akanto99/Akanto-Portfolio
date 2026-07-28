"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";
import Nav from "@/components/layout/Nav";
import MobileNav from "@/components/layout/MobileNav";
import Container from "@/components/shared/Container";

const Header = () => {
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="absolute inset-0 border-b border-white/10 bg-primary/80 backdrop-blur-xl"
        style={{ opacity: backgroundOpacity }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px bg-white/10"
        style={{ opacity: borderOpacity }}
      />
      <Container className="relative flex h-20 items-center justify-between">
        <Link href="/#home" aria-label="Go to home section">
          <Logo />
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          <Nav />
          <Button asChild size="default">
            <Link href="/#contact">Hire Me</Link>
          </Button>
        </div>

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </Container>
    </motion.header>
  );
};

export default Header;
