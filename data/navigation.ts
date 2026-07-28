import type { NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Services", href: "/#services" },
  { name: "Education", href: "/#education" },
  { name: "Certificates", href: "/#certificates" },
  { name: "Blog", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
];

export const sectionIds = navLinks.map((link) => link.href.replace("/#", ""));
