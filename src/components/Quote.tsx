"use client";
import { wa } from "@/data/site";

const services = [
  "Corporate catering",
  "Event catering",
  "Individual catering",
  "Table reservation",
];

export default function Quote() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const d: Record<string, string> = {};
    fd.forEach((value, key) => {
      d[key] = String(value);
    });

    window.open(
      wa(
        `Catering quote request\nName: ${d.name}\nService: ${d.service}\nDate: ${d.date}\nGuests: ${d.guests}\nLocation: ${d.place}`
      ),
      "_blank",
      "noopener"
    );
  }

  return (
    <form
      onSubmit={send}
      className="relative grid gap-5 overflow-hidden rounded-3xl bg-ivory p-6 text-ink shadow-[0_30px_80px_-40px_#173d2b66] ring-1 ring-forest/10 sm:grid-cols-2 sm:p-8"
    >
      {/* Subtle decorative gold corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl"
      />

      {/* Service */}
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">
          Service
        </span>
        <div className="relative">
          <select
            className="field appearance-none pr-10"
            name="service"
            defaultValue={services[0]}
          >
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </label>

      {/* Name */}
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">
          Your name
        </span>
        <input
          className="field"
          name="name"
          required
          autoComplete="name"
          placeholder="e.g. Adaeze Okafor"
        />
      </label>

      {/* Guests */}
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">
          Number of people
        </span>
        <input
          className="field"
          name="guests"
          type="number"
          min="1"
          required
          inputMode="numeric"
          placeholder="e.g. 25"
        />
      </label>

      {/* Date */}
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">
          Date
        </span>
        <input
          className="field"
          name="date"
          type="date"
          required
        />
      </label>

      {/* Location */}
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">
          Location
        </span>
        <input
          className="field"
          name="place"
          required
          autoComplete="address-level2"
          placeholder="e.g. Lekki, Lagos"
        />
      </label>

      {/* Submit */}
      <button className="btn btn-gold mt-2 w-full rounded-full py-3.5 text-base sm:col-span-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        Send request on WhatsApp
      </button>

      {/* Footnote */}
      <p className="flex items-center justify-center gap-2 text-center text-xs text-forest/60 sm:col-span-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0 text-gold"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        Our team confirms every request directly.
      </p>
    </form>
  );
}