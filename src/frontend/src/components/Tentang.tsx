import { Landmark } from "lucide-react";

export default function Tentang() {
  return (
    <section id="tentang" className="bg-background py-24 md:py-32">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Tentang Kami
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
              Kresnayana
            </h2>
            <div className="mt-5 h-px w-16 bg-accent" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              Kantor hukum atau law firm adalah tempat kerja resmi bagi para
              advokat atau pengacara untuk memberikan layanan jasa hukum kepada
              masyarakat. Layanan ini mencakup konsultasi, pendampingan, dan
              pembelaan hukum baik di dalam maupun di luar pengadilan.
            </p>
          </div>
          <div className="flex items-center justify-center rounded-sm border border-border bg-muted/40 p-12">
            <span className="inline-flex h-24 w-24 items-center justify-center rounded-sm border border-accent/40 bg-card text-accent">
              <Landmark className="h-12 w-12" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
