import { describe, expect, it } from "vitest";
import {
  VEHICLES,
  bookingSchema,
  buildBookingMessage,
  buildWhatsAppUrl,
} from "@/lib/booking";

const valid = {
  name: "Ravi Kumar",
  phone: "9876543210",
  pickup: "Madurai",
  destination: "Kodaikanal",
  date: "2026-12-25",
  time: "06:30",
  passengers: "18",
  vehicleId: "aaron",
};

describe("booking", () => {
  it("lists the four vehicles with their seat counts", () => {
    expect(VEHICLES.map((v) => [v.name, v.type, v.seats])).toEqual([
      ["AARON", "Coach Van", 22],
      ["PRINCY", "Eicher Van", 20],
      ["NK", "Car", 5],
      ["GK LITHANYA SRI", "Tata Sumo", 10],
    ]);
  });

  it("sends every booking detail to WhatsApp number 9360828279", () => {
    const booking = bookingSchema.parse(valid);
    const url = buildWhatsAppUrl(buildBookingMessage(booking));
    expect(url.startsWith("https://wa.me/919360828279?text=")).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    for (const part of [
      "Ravi Kumar",
      "9876543210",
      "Madurai",
      "Kodaikanal",
      "25 Dec 2026",
      "6:30 AM",
      "Passengers: 18",
      "AARON – Coach Van (22 seats)",
    ]) {
      expect(text).toContain(part);
    }
  });

  it("rejects more passengers than the vehicle has seats", () => {
    expect(bookingSchema.safeParse({ ...valid, passengers: "6", vehicleId: "nk" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, passengers: "5", vehicleId: "nk" }).success).toBe(true);
  });

  it("requires all fields", () => {
    expect(bookingSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, vehicleId: "" }).success).toBe(false);
  });
});
