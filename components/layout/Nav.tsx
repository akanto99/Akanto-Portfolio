"use client";

import { usePathname } from "next/navigation";
import { navLinks, sectionIds } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const Nav = () => {
  const pathname = usePathname();
  const activeId = useActiveSection(sectionIds);
  const onHome = pathname === "/";

  return (
    <nav className="flex items-center gap-5 2xl:gap-7">
      {navLinks.map((link) => {
        const isActive = onHome && activeId === link.href.replace("/#", "");
        return (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              "relative py-1 text-sm font-medium text-white/60 transition-colors hover:text-white",
              isActive && "text-white"
            )}
          >
            {link.name}
            {isActive && (
              <span className="absolute -bottom-1 left-0 h-px w-full bg-accent" />
            )}
          </a>
        );
      })}
    </nav>
  );
};

export default Nav;
