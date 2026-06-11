import { FaHeart } from "react-icons/fa6";
import { navLinks, profile, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section flex flex-col items-center gap-6 py-12 text-center">
        <a href="#home" className="flex items-center gap-3 text-lg font-bold">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-[#06080f]"
            style={{ background: "linear-gradient(135deg, #00e5ff, #7c4dff)" }}
          >
            {profile.initials}
          </span>
          {profile.name}
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-dot"
              aria-label={social.name}
            >
              <social.icon />
            </a>
          ))}
        </div>

        <p className="flex items-center gap-1.5 text-sm text-muted">
          Built with <FaHeart className="text-accent-3" /> by {profile.name} ·{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
