import { z } from "zod";
import { services } from "../data/services";

export const demoTimeSlots = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
  "7:00 PM",
];

/** Today's date as YYYY-MM-DD in the visitor's own time zone (not UTC). */
export function localTodayIso(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** True when the slot (e.g. "2:30 PM") on the given date has already started. */
export function isSlotInPast(
  date: string,
  slot: string,
  now: Date = new Date()
): boolean {
  const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(slot);
  if (!date || !match) return false;
  const hours = (Number(match[1]) % 12) + (match[3] === "PM" ? 12 : 0);
  const start = new Date(`${date}T00:00:00`);
  start.setHours(hours, Number(match[2]), 0, 0);
  return start.getTime() <= now.getTime();
}

const bookingFields = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[+\d\s()-]{7,20}$/, "Phone number contains invalid characters.")
    .refine(
      (val) => val.replace(/\D/g, "").length >= 7,
      "Please enter a valid phone number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  service: z
    .string()
    .refine(
      (val) => services.some((s) => s.id === val),
      "Please select a beauty service."
    ),
  date: z
    .string()
    .min(1, "Please choose a preferred date.")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(val + "T00:00:00");
      return !isNaN(selected.getTime()) && selected >= today;
    }, "Preferred date cannot be in the past."),
  time: z
    .string()
    .min(1, "Please select a preferred demo time slot."),
  message: z
    .string()
    .max(500, "Message must be under 500 characters.")
    .optional(),
});

export const bookingSchema = bookingFields.refine(
  (data) => !isSlotInPast(data.date, data.time),
  {
    path: ["time"],
    message: "That time has already passed today. Please choose a later slot.",
  }
);

export type BookingFormValues = z.infer<typeof bookingSchema>;

export type StoredBooking = BookingFormValues & {
  id: string;
  createdAt: string;
};
