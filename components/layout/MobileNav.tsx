"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CiMenuFries } from "react-icons/ci";
import { navLinks, sectionIds } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import Logo from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeId = useActiveSection(sectionIds);
  const onHome = pathname === "/";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-accent"
        aria-label="Open navigation menu"
      >
        <CiMenuFries className="text-[22px]" />
      </SheetTrigger>

      <SheetContent className="flex flex-col border-white/10 bg-primary">
        <div className="mb-12 mt-16 flex justify-center">
          <Logo size={44} />
        </div>

        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => {
            const isActive = onHome && activeId === link.href.replace("/#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-xl font-medium text-white/70 transition-colors hover:text-accent",
                  isActive && "text-accent"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
