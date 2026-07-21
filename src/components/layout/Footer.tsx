import Link from "next/link";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
} from "@/components/ui/icons";

const FOOTER_LINKS = ["Home", "Inventory", "Financing", "Blog", "Contact"];

const SOCIALS = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Twitter", Icon: TwitterIcon },
  { label: "Instagram", Icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-bold tracking-tight">TJERMIN</p>
          <p className="mt-1 text-sm text-white/60">
            © 2026 Tjermin. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((label) => (
            <Link
              key={label}
              href="/"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-2">
          {SOCIALS.map(({ label, Icon }) => (
            <Link
              key={label}
              href="/"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              <Icon />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
