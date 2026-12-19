import { z } from "zod";

/** WhatsApp number that receives bookings, with India country code. */
export const WHATSAPP_NUMBER = "919360828279";
export const DISPLAY_PHONE = "+91 93608 28279";

export const VEHICLES = [
  { id: "aaron", name: "AARON", type: "Coach Van", seats: 22 },
  { id: "princy", name: "PRINCY", type: "Eicher Van", seats: 20 },
  { id: "nk", name: "NK", type: "Car", seats: 5 },
  { id: "gk-lithanya-sri", name: "GK LITHANYA SRI", type: "Tata Sumo", seats: 10 },
] as const;

export type Vehicle = (typeof VEHICLES)[number];

export function findVehicle(id: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.id === id);
}

export const bookingSchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your name").max(80, "Name is too long"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9][0-9\s-]{8,16}$/, "Enter a valid phone number"),
    pickup: z.string().trim().min(1, "Enter the pickup place").max(120, "Too long"),
    destination: z.string().trim().min(1, "Enter the destination").max(120, "Too long"),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a travel date"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a pickup time"),
    passengers: z
      .string()
      .trim()
      .regex(/^\d{1,3}$/, "Enter the number of passengers")
      .transform(Number)
      .refine((n) => n >= 1, "At least 1 passenger"),
    vehicleId: z.string().refine((id) => findVehicle(id) !== undefined, "Choose a vehicle"),
  })
  .superRefine((val, ctx) => {
    const vehicle = findVehicle(val.vehicleId);
    if (vehicle && val.passengers > vehicle.seats) {
      ctx.addIssue({
        code: "custom",
        path: ["passengers"],
        message: `${vehicle.name} has only ${vehicle.seats} seats`,
      });
    }
  });

export type BookingInput = z.input<typeof bookingSchema>;
export type Booking = z.output<typeof bookingSchema>;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1] ?? m ?? "";
  return `${Number(d)} ${month} ${y ?? ""}`;
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  const hour = Number(h);
  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${m ?? "00"} ${suffix}`;
}

export function buildBookingMessage(b: Booking): string {
  const vehicle = findVehicle(b.vehicleId);
  const vehicleLine = vehicle
    ? `${vehicle.name} – ${vehicle.type} (${vehicle.seats} seats)`
    : b.vehicleId;
  return [
    "*New Booking – MIRACLE RIDES*",
    "",
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Pickup: ${b.pickup}`,
    `Destination: ${b.destination}`,
    `Date: ${formatDate(b.date)}`,
    `Time: ${formatTime(b.time)}`,
    `Passengers: ${b.passengers}`,
    `Vehicle: ${vehicleLine}`,
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
