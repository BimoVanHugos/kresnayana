import { Quote } from "lucide-react";
import { useGetTestimonials } from "../hooks/useQueries";

export default function Testimonials() {
  const { data: testimonials = [] } = useGetTestimonials();

  return (
    <section id="testimoni" className="bg-muted/40 py-24 md:py-32">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Kata Mereka
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Testimoni
          </h2>
          <div className="mt-5 h-px w-16 bg-accent" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Kepercayaan klien adalah fondasi dari setiap perkara yang kami
            tangani.
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id.toString()}
              data-ocid={`testimoni.item.${testimonial.id.toString()}`}
              className="flex flex-col rounded-sm border border-border bg-card p-8 transition-smooth hover:shadow-lg"
            >
              <Quote className="h-7 w-7 text-accent" />
              <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-foreground">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="h-px w-8 bg-accent" />
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  {testimonial.author}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
