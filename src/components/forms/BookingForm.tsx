"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Trash2,
} from "lucide-react";
import { services } from "../../lib/data/services";
import { buildWhatsAppUrl } from "../../lib/config";
import {
  BookingFormValues,
  bookingSchema,
  demoTimeSlots,
  localTodayIso,
  StoredBooking,
} from "../../lib/validators/booking";

const STORAGE_KEY = "faiza_demo_bookings";

const BookingForm = () => {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  // Ignore unknown ids in the URL so the form never holds an invalid service
  const preselectedService = services.some((s) => s.id === requestedService)
    ? requestedService
    : "";

  const [confirmedBooking, setConfirmedBooking] =
    useState<StoredBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<StoredBooking[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: preselectedService,
      date: "",
      time: "",
      message: "",
    },
  });

  const selectedTime = watch("time");
  const selectedServiceId = watch("service");

  useEffect(() => {
    if (preselectedService) {
      setValue("service", preselectedService);
    }
  }, [preselectedService, setValue]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const stored: unknown = JSON.parse(raw);
        if (Array.isArray(stored)) {
          setSavedBookings(stored.filter((b) => b && typeof b.id === "string"));
        }
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    }
  }, []);

  const todayIso = localTodayIso();

  const onSubmit = (data: BookingFormValues) => {
    const parsed = bookingSchema.safeParse(data);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof BookingFormValues;
        if (field) {
          setError(field, { type: "manual", message: issue.message });
        }
      });
      return;
    }

    const newBooking: StoredBooking = {
      ...parsed.data,
      id: `FBS-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleString(),
    };

    const updated = [newBooking, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setConfirmedBooking(newBooking);
  };

  const clearSaved = () => {
    setSavedBookings([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const getServiceName = (id: string) =>
    services.find((s) => s.id === id)?.name || id;

  if (confirmedBooking) {
    const waText = `Hello Faiza Beauty Salon! I submitted a demo booking request (${confirmedBooking.id}):\n- Name: ${confirmedBooking.name}\n- Service: ${getServiceName(confirmedBooking.service)}\n- Date: ${confirmedBooking.date}\n- Time: ${confirmedBooking.time}\nPlease let me know your availability.`;

    return (
      <div className="bg-ivory border border-champagne/40 p-8 sm:p-10 max-w-2xl mx-auto text-center shadow-sm">
        <CheckCircle2 size={44} className="text-champagne mx-auto mb-4" />
        <p className="text-xs uppercase tracking-[0.25em] text-champagne font-medium">
          Demo Request Recorded
        </p>
        <h2 className="text-3xl font-serif text-chocolate mt-2 mb-3">
          Thank You, {confirmedBooking.name}
        </h2>
        <p className="text-sm text-chocolate-light mb-6">
          Your demo appointment request (Ref:{" "}
          <span className="font-semibold text-chocolate">
            {confirmedBooking.id}
          </span>
          ) has been saved locally in your browser.
        </p>

        <div className="bg-ivory-dark/70 border border-champagne/30 p-5 text-left space-y-2 text-sm mb-6">
          <p>
            <span className="font-medium text-chocolate">Service:</span>{" "}
            {getServiceName(confirmedBooking.service)}
          </p>
          <p>
            <span className="font-medium text-chocolate">Preferred Date:</span>{" "}
            {confirmedBooking.date}
          </p>
          <p>
            <span className="font-medium text-chocolate">Demo Time Slot:</span>{" "}
            {confirmedBooking.time}
          </p>
          <p>
            <span className="font-medium text-chocolate">Contact:</span>{" "}
            {confirmedBooking.phone} &bull; {confirmedBooking.email}
          </p>
          {confirmedBooking.message && (
            <p>
              <span className="font-medium text-chocolate">Notes:</span>{" "}
              {confirmedBooking.message}
            </p>
          )}
        </div>

        <div className="bg-blush/40 border border-champagne/40 p-3.5 text-xs text-chocolate flex items-start gap-2 text-left mb-6">
          <Info size={16} className="shrink-0 mt-0.5 text-chocolate" />
          <span>
            <strong>Demo Notice:</strong> This is an interactive client-presentation
            demo. No real appointment has been submitted to the salon.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-chocolate text-ivory text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors"
          >
            <MessageCircle size={16} />
            Send Details via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmedBooking(null);
              reset();
            }}
            className="px-6 py-3 border border-chocolate text-chocolate text-sm tracking-wide hover:bg-chocolate hover:text-ivory transition-colors"
          >
            Book Another Demo Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-ivory border border-champagne/40 p-6 sm:p-10 shadow-sm space-y-6"
      >
        <div className="bg-blush/35 border border-champagne/35 p-4 text-xs sm:text-sm text-chocolate flex items-start gap-2.5">
          <Info size={18} className="shrink-0 mt-0.5 text-chocolate" />
          <p>
            <strong>Demo Booking Notice:</strong> Time slots below are illustrative
            demo options and do not reflect live salon availability. Requests are saved
            locally in your browser for demonstration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Customer Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
            >
              Customer Name *
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Ayesha Noor"
              {...register("name")}
              className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
            />
            {errors.name && (
              <p className="text-xs text-red-700 mt-1.5">{errors.name.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="e.g. +1 555 234 5678"
              {...register("phone")}
              className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
            />
            {errors.phone && (
              <p className="text-xs text-red-700 mt-1.5">{errors.phone.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              placeholder="e.g. you@example.com"
              {...register("email")}
              className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
            />
            {errors.email && (
              <p className="text-xs text-red-700 mt-1.5">{errors.email.message}</p>
            )}
          </div>

          {/* Service */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
            >
              Select Service *
            </label>
            <select
              id="service"
              {...register("service")}
              value={selectedServiceId}
              onChange={(e) =>
                setValue("service", e.target.value, { shouldValidate: true })
              }
              className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
            >
              <option value="">Choose a service...</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.price})
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="text-xs text-red-700 mt-1.5">
                {errors.service.message}
              </p>
            )}
          </div>

          {/* Preferred Date */}
          <div>
            <label
              htmlFor="date"
              className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
            >
              Preferred Date *
            </label>
            <div className="relative">
              <input
                id="date"
                type="date"
                min={todayIso}
                {...register("date")}
                className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
              />
            </div>
            {errors.date && (
              <p className="text-xs text-red-700 mt-1.5">{errors.date.message}</p>
            )}
          </div>
        </div>

        {/* Demo Time Slots */}
        <div>
          <span className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2.5">
            Select Preferred Time (Demo Slots) *
          </span>
          <input type="hidden" {...register("time")} />
          <div className="flex flex-wrap gap-2.5">
            {demoTimeSlots.map((slot) => {
              const active = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setValue("time", slot, { shouldValidate: true })
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs border transition-colors ${
                    active
                      ? "bg-chocolate text-ivory border-chocolate"
                      : "bg-ivory-dark/40 text-chocolate border-champagne/45 hover:border-chocolate"
                  }`}
                >
                  <Clock size={12} />
                  {slot}
                </button>
              );
            })}
          </div>
          {errors.time && (
            <p className="text-xs text-red-700 mt-1.5">{errors.time.message}</p>
          )}
        </div>

        {/* Additional Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs uppercase tracking-[0.18em] text-chocolate font-medium mb-2"
          >
            Additional Message (Optional)
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Share any inspiration, skin sensitivities, or event timing details..."
            {...register("message")}
            className="w-full px-4 py-3 bg-ivory-dark/40 border border-champagne/45 text-chocolate text-sm focus:outline-none focus:border-chocolate"
          />
          {errors.message && (
            <p className="text-xs text-red-700 mt-1.5">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-chocolate text-ivory text-sm tracking-wide hover:bg-champagne hover:text-chocolate transition-colors disabled:opacity-60"
          >
            <Calendar size={16} />
            Confirm Demo Appointment
          </button>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-chocolate text-chocolate text-sm tracking-wide hover:bg-chocolate hover:text-ivory transition-colors"
          >
            <MessageCircle size={16} />
            Book via WhatsApp
          </a>
        </div>
      </form>

      {/* LocalStorage Demo History */}
      {savedBookings.length > 0 && (
        <div className="bg-ivory-dark/60 border border-champagne/30 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-serif text-chocolate">
              Recent Demo Requests (Saved Locally)
            </h3>
            <button
              type="button"
              onClick={clearSaved}
              className="inline-flex items-center gap-1.5 text-xs text-chocolate-light hover:text-chocolate transition"
            >
              <Trash2 size={13} />
              Clear History
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedBookings.map((b) => (
              <div
                key={b.id}
                className="bg-ivory p-4 border border-champagne/25 text-xs space-y-1"
              >
                <div className="flex justify-between font-medium text-chocolate">
                  <span>{getServiceName(b.service)}</span>
                  <span className="text-champagne">{b.id}</span>
                </div>
                <p className="text-chocolate-light">
                  {b.name} &bull; {b.date} at {b.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
