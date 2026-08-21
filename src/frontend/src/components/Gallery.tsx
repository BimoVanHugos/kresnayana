import { useGetGallery } from "../hooks/useQueries";

export default function Gallery() {
  const { data: gallery = [] } = useGetGallery();

  return (
    <section id="gallery" className="bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Kantor Kami
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Galeri
          </h2>
          <div className="mt-5 h-px w-16 bg-accent" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Suasana kantor Kresnayana — ruang kerja yang tenang dan profesional
            untuk melayani kebutuhan hukum Anda.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((image) => (
            <li
              key={image.id.toString()}
              data-ocid={`gallery.item.${image.id.toString()}`}
              className="group relative overflow-hidden rounded-sm border border-border"
            >
              <img
                src={image.url}
                alt={image.caption}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-primary-foreground">
                {image.caption}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
