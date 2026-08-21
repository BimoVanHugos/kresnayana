import { Scale } from "lucide-react";
import { useGetBusinessInfo } from "../hooks/useQueries";

const NAV_LINKS = [
  { href: "#top", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#services", label: "Layanan" },
  { href: "#team", label: "Tim" },
  { href: "#visit", label: "Lokasi" },
  { href: "#book", label: "Kontak" },
];

export default function Header() {
  const { data: info } = useGetBusinessInfo();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          data-ocid="header.logo_link"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Scale className="h-5 w-5 text-accent" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            {info?.name ?? "Kresnayana"}
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={`header.nav_${link.label.toLowerCase()}`}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#book"
          data-ocid="header.cta_button"
          className="rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-smooth hover:opacity-90"
        >
          Konsultasi
        </a>
      </div>
    </header>
  );
}
