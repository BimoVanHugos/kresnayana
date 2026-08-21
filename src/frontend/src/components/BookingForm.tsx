import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useSubmitBookingRequest } from "../hooks/useQueries";

const inputClasses =
  "w-full rounded-sm border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export default function BookingForm() {
  const submitBooking = useSubmitBookingRequest();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    await submitBooking.mutateAsync({
      name: name.trim(),
      contact: contact.trim(),
      service: "",
      preferredTime: "",
      message: message.trim(),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        id="book"
        data-ocid="booking.success_state"
        className="flex flex-col items-center justify-center rounded-sm border border-primary-foreground/20 bg-primary-foreground/10 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-accent" />
        <h3 className="mt-5 font-display text-2xl font-semibold">
          Permintaan Terkirim
        </h3>
        <p className="mt-3 max-w-sm text-primary-foreground/75">
          Terima kasih, {name.trim()}. Tim kami akan segera menghubungi Anda
          untuk menindaklanjuti permintaan konsultasi.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setContact("");
            setMessage("");
          }}
          className="mt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Kirim permintaan lain
        </button>
      </div>
    );
  }

  return (
    <form
      id="book"
      onSubmit={handleSubmit}
      className="rounded-sm border border-primary-foreground/20 bg-primary-foreground/10 p-8"
    >
      <h3 className="font-display text-2xl font-semibold">
        Permintaan Konsultasi
      </h3>
      <p className="mt-2 text-sm text-primary-foreground/70">
        Isi formulir di bawah ini dan tim kami akan menghubungi Anda.
      </p>
      <div className="mt-6 grid gap-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-primary-foreground/75">
            Nama Lengkap *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            data-ocid="booking.name_input"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-primary-foreground/75">
            Nomor Telepon / Email *
          </span>
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Nomor yang dapat dihubungi"
            data-ocid="booking.contact_input"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-primary-foreground/75">
            Deskripsi Kebutuhan Hukum
          </span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Jelaskan secara singkat permasalahan atau kebutuhan hukum Anda…"
            data-ocid="booking.message_input"
            className={inputClasses}
          />
        </label>
      </div>
      {submitBooking.isError && (
        <p className="mt-4 text-sm text-red-300">
          Terjadi kendala saat mengirim permintaan. Silakan coba lagi.
        </p>
      )}
      <button
        type="submit"
        disabled={submitBooking.isPending}
        data-ocid="booking.submit_button"
        className="mt-6 w-full rounded-sm bg-accent px-7 py-3.5 font-semibold text-accent-foreground transition-smooth hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitBooking.isPending ? "Mengirim…" : "Kirim Permintaan Konsultasi"}
      </button>
      <p className="mt-3 text-center text-xs text-primary-foreground/50">
        Data Anda hanya digunakan untuk menindaklanjuti permintaan konsultasi.
      </p>
    </form>
  );
}
