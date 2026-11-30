import { Suspense } from "react";
import type { Metadata } from "next";
import PageHeader from "../../components/ui/PageHeader";
import BookingForm from "../../components/forms/BookingForm";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Request a demo beauty, hair, skincare, or bridal makeup appointment at Faiza Beauty Salon.",
};

export default function BookPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Reservations"
        title="Book Your Appointment"
        subtitle="Select your preferred treatment and demo time slot below. Requests are saved locally for presentation purposes."
      />

      <section className="py-16 md:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="p-10 text-center text-sm text-chocolate-light border border-champagne/30">
                Loading booking experience...
              </div>
            }
          >
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
