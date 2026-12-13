import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import { profile } from "@/lib/profile";

export function GmailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <path fill="var(--brand-g-blue)" d="M6 38h7V22L4 15v20a3 3 0 0 0 2 3Z" />
      <path fill="var(--brand-g-green)" d="M35 38h7a3 3 0 0 0 2-3V15l-9 7Z" />
      <path fill="var(--brand-g-yellow)" d="M35 12v10l9-7v-3c0-3.7-4.2-5.8-7.2-3.6Z" />
      <path fill="var(--brand-g-red)" d="M13 22V12l11 8.3L35 12v10l-11 8.3Z" />
      <path fill="var(--brand-g-darkred)" d="M4 12v3l9 7V12l-1.8-1.6C8.2 8.2 4 10.3 4 12Z" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.75v5.6h-4v-4.96c0-1.18-.02-2.7-1.74-2.7-1.74 0-2 1.28-2 2.61v5.05h-4v-11Z" />
    </svg>
  );
}

export function WhatsappIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.42 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.42h-.46Z" />
    </svg>
  );
}

const items = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", href: profile.whatsapp, Icon: WhatsappIcon },
];

/** Smaller, stationary versions of the intro's contact badges. */
export function FooterContactLinks() {
  const links = [
    { label: "Gmail", href: `mailto:${profile.email}`, Icon: GmailIcon, shape: "rounded-full", color: "" },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon, shape: "rounded-[30%] rotate-12", color: "-rotate-12 text-[var(--brand-linkedin)]" },
    { label: "WhatsApp", href: profile.whatsapp, Icon: WhatsappIcon, shape: "rounded-[38%]", color: "text-[var(--brand-whatsapp)]" },
  ];
  return (
    <ul className="flex items-center justify-center gap-4">
      {links.map(({ label, href, Icon, shape, color }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={cn("contact-badge-shadow grid size-10 place-items-center bg-card p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", shape)}
          >
            <Icon className={cn("size-full", color)} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Branded header badges share the same logos as the floating contact badges. */
export function SocialLinks({ className, large = false, branded = false }: { className?: string; large?: boolean; branded?: boolean }) {
  const links = branded
    ? [...items, { label: "Gmail", href: `mailto:${profile.email}`, Icon: GmailIcon }]
    : items;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ label, href, Icon }, i) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            style={{ animationDelay: `${i * 0.8}s` }}
            className={cn(
              "grid shrink-0 place-items-center rounded-full transition-transform duration-300 hover:-translate-y-1 hover:rotate-12 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              "animate-ring bg-sky-gradient shadow-soft text-primary-foreground",
              branded && "[&_svg_path]:fill-current",
              large ? "size-12" : "size-9 sm:size-10",
            )}
          >
            <Icon className={large ? "size-6" : branded ? "size-6" : "size-[1.05rem] sm:size-5"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
