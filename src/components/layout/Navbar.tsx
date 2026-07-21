import Link from "next/link";
import { CartButton } from "@/components/layout/CartButton";
import { WishlistNavButton } from "@/components/layout/WishlistNavButton";
import { SearchBar } from "@/components/layout/SearchBar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { UserIcon } from "@/components/ui/icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/" },
  { label: "Collections", href: "/" },
  { label: "Contact", href: "/" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-1">
          <MobileMenu links={NAV_LINKS} />
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-navy"
          >
            TJERMIN
          </Link>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 text-navy">
          <SearchBar />
          <button
            aria-label="Account"
            className="hidden rounded-full p-2 transition-colors hover:bg-neutral-100 sm:block"
          >
            <UserIcon />
          </button>
          <WishlistNavButton />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
