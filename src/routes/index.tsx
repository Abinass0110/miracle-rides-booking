import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  LogIn,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Users,
  X,
} from "lucide-react";

import heroRoad from "@/assets/hero-road.jpg";
import coachVan from "@/assets/coach-van.jpg";
import eicherVan from "@/assets/eicher-van.jpg";
import car from "@/assets/car.jpg";
import tataSumo from "@/assets/tata-sumo.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DISPLAY_PHONE,
  VEHICLES,
  WHATSAPP_NUMBER,
  bookingSchema,
  buildBookingMessage,
  buildWhatsAppUrl,
  type BookingInput,
  type Vehicle,
} from "@/lib/booking";

const TITLE = "MIRACLE RIDES – Van & Car Travel Booking";
const DESCRIPTION =
  "Book AARON coach van (22 seats), PRINCY Eicher van (20 seats), GK LITHANYA SRI Tata Sumo (10 seats) or NK car (5 seats). Send your trip on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const VEHICLE_IMAGES: Record<Vehicle["id"], string> = {
  aaron: coachVan,
  princy: eicherVan,
  nk: car,
  "gk-lithanya-sri": tataSumo,
};

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#vehicles", label: "Vehicles" },
  { href: "#booking", label: "Booking" },
  { href: "#contact", label: "Contact" },
] as const;

const EMPTY: BookingInput = {
  name: "",
  phone: "",
  pickup: "",
  destination: "",
  date: "",
  time: "",
  passengers: "",
  vehicleId: "",
};

type Errors = Partial<Record<keyof BookingInput, string>>;

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
      <span className="font-display text-lg font-extrabold tracking-wide text-primary-deep">
        MIRACLE RIDES
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <Button asChild variant="outline" className="rounded-full px-5">
            <a href="/login">
              <LogIn className="h-4 w-4" /> Login
            </a>
          </Button>
          <Button asChild className="rounded-full px-5">
            <a href="#booking">Book Now</a>
          </Button>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary-deep md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-accent"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/login"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-3 text-base font-bold text-primary hover:bg-accent"
          >
            Login
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src={heroRoad}
        alt="A van travelling on a hill road at sunrise"
        fetchPriority="high"
        width={1600}
        height={900}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground backdrop-blur-sm">
          Vans &amp; cars for every trip
        </p>
        <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
          Travel together with MIRACLE RIDES
        </h1>
        <p className="mt-5 max-w-xl text-base text-primary-foreground/85 sm:text-lg">
          Choose from four vehicles seating 5 to 22 passengers and send your trip details straight
          to us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-primary-foreground px-7 text-base font-bold text-primary hover:bg-primary-foreground/90"
          >
            <a href="#booking">
              Book a Ride <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-primary-foreground/50 bg-transparent px-7 text-base font-bold text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
          >
            <a href="#vehicles">See Vehicles</a>
          </Button>
        </div>
        <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 text-primary-foreground">
          {[
            ["4", "Vehicles"],
            ["5–22", "Seats"],
            ["WhatsApp", "Booking"],
          ].map(([value, label]) => (
            <div key={label} className="border-l-2 border-primary-foreground/40 pl-3">
              <dt className="font-display text-xl font-bold sm:text-2xl">{value}</dt>
              <dd className="text-xs uppercase tracking-wider text-primary-foreground/75">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-primary-deep sm:text-4xl">{title}</h2>
      <p className="mt-3 text-muted-foreground">{text}</p>
    </div>
  );
}

function Vehicles({ onBook }: { onBook: (id: Vehicle["id"]) => void }) {
  return (
    <section id="vehicles" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Vehicles"
          title="Pick the right ride for your group"
          text="From a small family trip to a full group tour, there is a vehicle for you."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VEHICLES.map((v) => (
            <article
              key={v.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={VEHICLE_IMAGES[v.id]}
                  alt={`${v.name} – ${v.type}`}
                  loading="lazy"
                  width={1000}
                  height={750}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1 text-xs font-bold text-primary-deep shadow-soft">
                  <Users className="h-3.5 w-3.5 text-primary" /> {v.seats} seats
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{v.type}</p>
                <h3 className="mt-1 text-xl font-bold text-primary-deep">{v.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  Seats up to {v.seats} passengers.
                </p>
                <Button className="mt-5 w-full rounded-full" onClick={() => onBook(v.id)}>
                  Book {v.name}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold text-primary-deep">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = "h-11 rounded-xl bg-background text-base md:text-sm";

function Booking({
  form,
  setForm,
}: {
  form: BookingInput;
  setForm: React.Dispatch<React.SetStateAction<BookingInput>>;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [today, setToday] = useState<string | undefined>(undefined);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setToday(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  const update = (key: keyof BookingInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof BookingInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      if (today && form.date && form.date < today && !next.date) {
        next.date = "Choose today or a later date";
      }
      setErrors(next);
      setSentUrl(null);
      return;
    }
    if (today && result.data.date < today) {
      setErrors({ date: "Choose today or a later date" });
      setSentUrl(null);
      return;
    }
    setErrors({});
    setSaveError(null);
    setSentUrl(null);
    setIsSaving(true);
    const url = buildWhatsAppUrl(buildBookingMessage(result.data));
    const whatsappWindow = window.open("about:blank", "_blank");
    try {
      const { saveBooking } = await import("@/lib/firebase");
      await saveBooking(result.data);
      setSentUrl(url);
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.location.href = url;
    } catch {
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
      setSaveError("We couldn't save your booking. Please try again; WhatsApp was not opened.");
    } finally {
      setIsSaving(false);
    }
  };

  const describe = (id: string, key: keyof BookingInput) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};

  return (
    <section id="booking" className="bg-secondary py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Booking</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary-deep sm:text-4xl">
            Book your ride in a minute
          </h2>
          <p className="mt-3 text-muted-foreground">
            Fill in your trip details and tap the button. WhatsApp opens with your booking ready to
            send to us.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: MapPin, text: "Tell us your pickup and destination" },
              { icon: CalendarDays, text: "Choose your date, time and vehicle" },
              { icon: MessageCircle, text: "Send the booking on WhatsApp" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm font-semibold text-primary-deep">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary shadow-soft">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          aria-label="Booking form"
          className="rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Customer name" error={errors.name}>
              <Input
                id="name"
                autoComplete="name"
                maxLength={80}
                placeholder="Your full name"
                className={inputClass}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                {...describe("name", "name")}
              />
            </Field>
            <Field id="phone" label="Phone number" error={errors.phone}>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={17}
                placeholder="10-digit mobile number"
                className={inputClass}
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                {...describe("phone", "phone")}
              />
            </Field>
            <Field id="pickup" label="Pickup location" error={errors.pickup}>
              <Input
                id="pickup"
                maxLength={120}
                placeholder="Where should we pick you up?"
                className={inputClass}
                value={form.pickup}
                onChange={(e) => update("pickup", e.target.value)}
                {...describe("pickup", "pickup")}
              />
            </Field>
            <Field id="destination" label="Destination" error={errors.destination}>
              <Input
                id="destination"
                maxLength={120}
                placeholder="Where are you going?"
                className={inputClass}
                value={form.destination}
                onChange={(e) => update("destination", e.target.value)}
                {...describe("destination", "destination")}
              />
            </Field>
            <Field id="date" label="Travel date" error={errors.date}>
              <Input
                id="date"
                type="date"
                min={today}
                className={inputClass}
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                {...describe("date", "date")}
              />
            </Field>
            <Field id="time" label="Pickup time" error={errors.time}>
              <Input
                id="time"
                type="time"
                className={inputClass}
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                {...describe("time", "time")}
              />
            </Field>
            <Field id="passengers" label="Passengers" error={errors.passengers}>
              <Input
                id="passengers"
                type="number"
                inputMode="numeric"
                min={1}
                max={22}
                placeholder="Number of people"
                className={inputClass}
                value={form.passengers}
                onChange={(e) => update("passengers", e.target.value)}
                {...describe("passengers", "passengers")}
              />
            </Field>
            <Field id="vehicle" label="Vehicle" error={errors.vehicleId}>
              <Select value={form.vehicleId} onValueChange={(v) => update("vehicleId", v)}>
                <SelectTrigger
                  id="vehicle"
                  className={`${inputClass} px-3`}
                  {...describe("vehicle", "vehicleId")}
                >
                  <SelectValue placeholder="Choose a vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {VEHICLES.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.name} – {v.type} ({v.seats} seats)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-7 h-12 w-full rounded-full bg-gradient-primary text-base font-bold shadow-elegant hover:opacity-95"
            disabled={isSaving}
          >
            <MessageCircle className="h-5 w-5" />
            {isSaving ? "Saving booking..." : "Save & Send on WhatsApp"}
          </Button>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Submitting saves your trip details to our booking database before opening WhatsApp.
          </p>

          {saveError && (
            <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {saveError}
            </p>
          )}

          {sentUrl && (
            <p role="status" className="mt-4 rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
              Booking saved. WhatsApp should now be open. If it did not open, {" "}
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2"
              >
                tap here to open WhatsApp
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-primary px-6 py-12 text-center shadow-elegant sm:px-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/80">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary-foreground sm:text-4xl">
            Talk to MIRACLE RIDES
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Call us or message us on WhatsApp for bookings and questions.
          </p>
          <p className="mt-6 font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
            {DISPLAY_PHONE}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-primary-foreground px-7 text-base font-bold text-primary hover:bg-primary-foreground/90"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-primary-foreground/50 bg-transparent px-7 text-base font-bold text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <a href={`tel:+${WHATSAPP_NUMBER}`}>
                <Phone className="h-5 w-5" /> Call Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const [form, setForm] = useState<BookingInput>(EMPTY);

  const bookVehicle = (id: Vehicle["id"]) => {
    setForm((prev) => ({ ...prev, vehicleId: id }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Vehicles onBook={bookVehicle} />
        <Booking form={form} setForm={setForm} />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {2026} MIRACLE RIDES. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
