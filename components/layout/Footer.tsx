import Link from "next/link";
import Logo from "@/components/shared/Logo";
import Container from "@/components/shared/Container";
import { socialLinks } from "@/data/socials";
import { siteConfig } from "@/lib/site-config";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="/#home" aria-label="Go to home section">
          <Logo size={32} />
        </Link>

        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          {socialLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="text-lg text-white/50 transition-colors hover:text-accent"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
