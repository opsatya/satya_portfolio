"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/primitives";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { CommandMenu } from "@/components/site/command-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/now", label: "Now" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl py-3"
          : "bg-transparent py-5"
      )}
    >
      <Container className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            aria-label="Satyajeet Singh, home"
            className="group flex items-center gap-3 font-medium tracking-[-0.01em] text-foreground"
          >
            {/* Picture scaled down inside the circle; fill matches the avatar's own background. */}
            <span className="flex size-9 items-end justify-center overflow-hidden rounded-full border border-border bg-[#9e8a7f] transition-[box-shadow] group-hover:ring-2 group-hover:ring-accent/60">
              <Image
                src="/images/avatar.png"
                alt=""
                width={30}
                height={30}
                priority
                className="size-[30px]"
              />
            </span>
            <span className="transition-colors group-hover:text-accent-text">Satyajeet Singh</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors hover:text-foreground",
                  isActive ? "font-medium text-foreground" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Mobile trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <CommandMenu />
          <ThemeToggle />
          
          <Button asChild size="sm" variant="default" className="hidden h-9 px-4 sm:inline-flex">
            <Link href="#contact">Get in touch</Link>
          </Button>

          {/* Mobile Sheet Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between">
              <div>
                <SheetHeader className="mb-8 border-b border-border pb-4">
                  <SheetTitle className="font-mono text-sm tracking-tight text-foreground">
                    Satyajeet Singh
                  </SheetTitle>
                  <p className="font-mono text-xs text-muted-foreground">
                    Software Development Engineer
                  </p>
                </SheetHeader>

                <div className="flex flex-col space-y-4">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "font-sans text-xl font-medium transition-colors hover:text-accent",
                      pathname === "/" ? "text-accent font-semibold" : "text-foreground"
                    )}
                  >
                    Home
                  </Link>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "font-sans text-xl font-medium transition-colors hover:text-accent",
                        pathname.startsWith(link.href) ? "text-accent font-semibold" : "text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="font-sans text-xl font-medium text-foreground hover:text-accent"
                  >
                    Contact
                  </Link>
                </div>
              </div>

              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex flex-col gap-2 font-mono text-xs text-muted-foreground">
                  <a
                    href="https://github.com/opsatya"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-1 hover:text-foreground"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/satyjeet-singh/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-1 hover:text-foreground"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-1 hover:text-foreground"
                  >
                    <span>Resume (PDF)</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
