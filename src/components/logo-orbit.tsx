import logo from "@/assets/logo.png.asset.json";
import { profile } from "@/lib/profile";
import { LinkedinIcon, WhatsappIcon } from "@/components/social-icons";

function GmailIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-full">
      <path fill="var(--brand-g-blue)" d="M6 38h7V22L4 15v20a3 3 0 0 0 2 3Z" />
      <path fill="var(--brand-g-green)" d="M35 38h7a3 3 0 0 0 2-3V15l-9 7Z" />
      <path fill="var(--brand-g-yellow)" d="M35 12v10l9-7v-3c0-3.7-4.2-5.8-7.2-3.6Z" />
      <path fill="var(--brand-g-red)" d="M13 22V12l11 8.3L35 12v10l-11 8.3Z" />
      <path fill="var(--brand-g-darkred)" d="M4 12v3l9 7V12l-1.8-1.6C8.2 8.2 4 10.3 4 12Z" />
    </svg>
  );
}

const badges = [
  { label: "Email", href: `mailto:${profile.email}`, pos: "left-[6%] top-[4%]", delay: "0s", shape: "rounded-full", Icon: () => <GmailIcon /> },
  { label: "WhatsApp", href: profile.whatsapp, pos: "right-[2%] top-[30%]", delay: "-1.6s", shape: "rounded-[38%]", Icon: () => <WhatsappIcon className="size-full text-[var(--brand-whatsapp)]" /> },
  { label: "LinkedIn", href: profile.linkedin, pos: "left-[22%] bottom-[0%]", delay: "-3.2s", shape: "rounded-[30%] rotate-12", Icon: () => <LinkedinIcon className="size-full -rotate-12 text-[var(--brand-linkedin)]" /> },
];

/** Logo in a white disc with contact badges floating around it, as in the intro clip. */
export function LogoOrbit() {
  return (
    <div className="animate-rise relative mx-auto size-64 sm:size-80">
      <div aria-hidden="true" className="absolute left-[18%] top-[20%] size-1/2 rounded-full bg-primary-glow/40 blur-3xl animate-blob" />
      <div aria-hidden="true" className="absolute bottom-[20%] right-[18%] size-1/2 rounded-full bg-[var(--brand-warm-glow)] blur-3xl animate-blob" style={{ animationDelay: "-4s" }} />
      <div className="orbit-disc absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card sm:size-40">
        <img src={logo.url} alt="Syed Abdul Wahab logo" className="size-[88%] rounded-full object-cover" />
      </div>
      {badges.map(({ label, href, pos, delay, shape, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className={`orbit-badge absolute ${pos} grid size-14 place-items-center bg-card p-3.5 sm:size-16 ${shape}`}
          style={{ animationDelay: delay }}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
