import { socials } from "@/lib/data";
import { FacebookIcon, InstagramIcon } from "./icons";

const icons = { Instagram: InstagramIcon, Facebook: FacebookIcon };

/** Round social icon buttons. */
export default function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`.trim()}>
      {socials.map((s) => {
        const Icon = icons[s.name];
        return (
          <a
            key={s.name}
            href={s.href}
            className="social"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name} — ${s.handle}`}
            title={`${s.name} · ${s.handle}`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
