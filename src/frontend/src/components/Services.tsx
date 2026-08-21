import { Scale } from "lucide-react";
import { useGetServices } from "../hooks/useQueries";

export default function Services() {
  const { data: services = [] } = useGetServices();

  return (
    <section id="services" className="bg-muted/40 py-24 md:py-32">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Layanan Kami
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Layanan Hukum
          </h2>
          <div className="mt-5 h-px w-16 bg-accent" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Pendampingan hukum yang profesional, teliti, dan terpercaya untuk
            setiap kebutuhan hukum Anda — baik di dalam maupun di luar
            pengadilan.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id.toString()}
              data-ocid={`services.item.${service.id.toString()}`}
              className="group flex flex-col rounded-sm border border-border bg-card p-8 transition-smooth hover:border-accent/50 hover:shadow-lg"
            >
              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-accent/40 text-accent">
                <Scale className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold">
                {service.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm text-muted-foreground">
                  {service.duration}
                </span>
                <span className="font-display text-lg font-semibold text-accent">
                  {service.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
