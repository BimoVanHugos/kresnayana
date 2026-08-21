import { MapPin } from "lucide-react";
import { useGetBusinessInfo } from "../hooks/useQueries";

const HERO_IMAGE = "/assets/generated/law-firm-hero.dim_1200x900.jpg";

export default function Hero() {
  const { data: info } = useGetBusinessInfo();

  return (
    <section
      id="top"
      className="container grid items-center gap-12 py-16 md:grid-cols-2 md:py-24"
    >
      <div>
        <p className="mb-4 inline-block rounded-sm border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
          {info?.tagline ?? "Kantor Hukum Kresnayana"}
        </p>
        <h1 className="font-display text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
          Pendampingan Hukum yang{" "}
          <span className="text-gradient-gold">Profesional</span> &amp;
          Terpercaya
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Kami hadir untuk melindungi hak dan kepentingan hukum Anda dengan
          integritas, ketelitian, dan dedikasi. Konsultasikan kebutuhan hukum
          Anda bersama tim advokat berpengalaman kami.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#book"
            data-ocid="hero.primary_button"
            className="rounded-sm bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-smooth hover:opacity-90"
          >
            Ajukan Konsultasi
          </a>
          <a
            href="#services"
            data-ocid="hero.secondary_button"
            className="rounded-sm border border-border px-7 py-3.5 font-semibold text-foreground transition-smooth hover:bg-muted"
          >
            Lihat Layanan Kami
          </a>
        </div>
        {info && (
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            {info.address}
          </p>
        )}
      </div>
      <div className="relative">
        <img
          src={HERO_IMAGE}
          alt="Suasana kantor hukum Kresnayana yang profesional dan elegan"
          className="aspect-[4/3] w-full rounded-sm object-cover shadow-xl"
        />
        <div className="absolute -bottom-5 left-6 rounded-sm bg-primary px-5 py-3 text-sm text-primary-foreground shadow-lg">
          Melayani dengan integritas &amp; kepercayaan
        </div>
      </div>
    </section>
  );
}
