import { cn } from "@/lib/utils";
import { profile } from "@/lib/profile";

/** Two-tone name with the white signature written across it. Sizes follow the font-size of the parent. */
export function BrandName({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-block font-display font-extrabold uppercase leading-none tracking-tight",
        className,
      )}
    >
      <span className="text-name-light">{profile.firstName}</span>
      <span className="text-foreground">{profile.lastName}</span>
      <span
        aria-hidden="true"
        className="signature-ink animate-sign pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%] -rotate-6 whitespace-nowrap font-signature text-[1.5em] font-normal normal-case tracking-normal"
      >
        {profile.signature}
      </span>
    </span>
  );
}
