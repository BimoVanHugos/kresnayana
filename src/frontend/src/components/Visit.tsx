import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useGetBusinessInfo } from "../hooks/useQueries";
import BookingForm from "./BookingForm";

const MAPS_URL = "https://maps.app.goo.gl/rmQ97wjbuL49kDVk6?g_st=aw";
const WHATSAPP_URL = "https://wa.me/62895634993672";

export default function Visit() {
  const { data: info } = useGetBusinessInfo();

  return (
    <section
      id="visit"
      className="bg-primary py-24 text-primary-foreground md:py-32"
    >
      <div className="container grid gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Hubungi Kami
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Lokasi &amp; Kontak
          </h2>
          <div className="mt-5 h-px w-16 bg-accent" />
          <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/75 md:text-lg">
            Konsultasikan kebutuhan hukum Anda. Tim kami siap membantu dan
            menjawab pertanyaan Anda.
          </p>

          {info && (
            <dl className="mt-10 space-y-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
                    Alamat
                  </dt>
                  <dd className="mt-1 leading-relaxed">{info.address}</dd>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="visit.maps_link"
                    className="mt-2 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
                    Jam Operasional
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {info.openingHours.map((entry) => (
                      <div key={entry.days} className="flex gap-4">
                        <span className="w-44">{entry.days}</span>
                        <span className="text-primary-foreground/75">
                          {entry.hours}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
                    Telepon / WhatsApp
                  </dt>
                  <dd className="mt-1">{info.phone}</dd>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="visit.whatsapp_button"
                    className="mt-3 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-smooth hover:opacity-90"
                  >
                    <Phone className="h-4 w-4" />
                    Hubungi Kami
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
                    Email
                  </dt>
                  <dd className="mt-1">{info.email}</dd>
                </div>
              </div>
            </dl>
          )}
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
