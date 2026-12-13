import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { SocialLinks } from "@/components/social-icons";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden="true" className="nav-veil pointer-events-none absolute inset-x-0 top-0 -z-10" />
      <nav
        aria-label="Main"
        className="animate-blur-in flex w-full items-center justify-center px-4 pb-3 pt-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-8 md:pt-7"
      >
        <SocialLinks branded className="hidden justify-self-start md:flex" />

        <Link
          to="/"
          aria-label="Abdul Wahab, home"
          className="rounded-full px-1 py-1 transition-transform duration-300 hover:scale-105 lg:-translate-y-1"
        >
          <BrandName className="text-2xl lg:text-[2rem]" />
        </Link>

        <a
          href="#contact"
          aria-label="Contact me"
          className="shine bg-sky-gradient shadow-soft group hidden h-10 shrink-0 items-center gap-2 justify-self-end rounded-full px-5 text-sm md:inline-flex font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span>
            Contact me
          </span>
          <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </header>
  );
}
