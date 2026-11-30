import { z } from "zod";

export const demoTimeSlots = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
  "7:00 PM",
];

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[+\d\s()-]{7,20}$/, "Phone number contains invalid characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  service: z
    .string()
    .min(1, "Please select a beauty service."),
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

export type BookingFormValues = z.infer<typeof bookingSchema>;

export type StoredBooking = BookingFormValues & {
  id: string;
  createdAt: string;
};
