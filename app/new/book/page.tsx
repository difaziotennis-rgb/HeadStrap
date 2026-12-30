"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Calendar } from "@/components/calendar";
import { BookingModal } from "@/components/booking-modal";
import { TimeSlot } from "@/lib/types";
import { migrateFromLocalStorage, readSlotsForDate } from "@/lib/booking-data";
import { SITE } from "../site";

function BookContent() {
  const searchParams = useSearchParams();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const hasHandledDeepLink = useRef(false);

  useEffect(() => {
    migrateFromLocalStorage();
  }, []);

  useEffect(() => {
    if (hasHandledDeepLink.current) return;
    const dateParam = searchParams.get("date");
    const hourParam = searchParams.get("hour");
    if (!dateParam || !hourParam) return;
    hasHandledDeepLink.current = true;
    const hour = parseFloat(hourParam);
    const date = new Date(`${dateParam}T12:00:00`);
    setSelectedDate(date);
    readSlotsForDate(dateParam).then((slots) => {
      const slot = slots[`${dateParam}-${hour}`];
      if (slot && slot.available && !slot.booked) {
        setSelectedSlot(slot);
        setIsModalOpen(true);
      }
    });
  }, [searchParams]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[#b0a99f]">Book</p>
      <h1 className="mt-2 font-serif text-[36px] tracking-tight sm:text-[44px]">Choose a time</h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#6b665e]">
        {SITE.lessonMinutes}-minute private lesson · ${SITE.lessonRate} · {SITE.club}. You’ll get a confirmation email
        once the lesson is accepted.
      </p>

      <div className="mt-8 rounded-2xl border border-[#e8e5df] bg-white p-5 shadow-sm sm:p-8">
        <Calendar
          key={refreshKey}
          onDateSelect={setSelectedDate}
          onTimeSlotSelect={(slot) => {
            if (slot.available && !slot.booked) {
              setSelectedSlot(slot);
              setIsModalOpen(true);
            }
          }}
          selectedDate={selectedDate}
        />
      </div>

      {isModalOpen && selectedSlot && (
        <BookingModal
          slot={selectedSlot}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onBookingComplete={() => {
            setIsModalOpen(false);
            setSelectedSlot(null);
            setSelectedDate(null);
            setRefreshKey((n) => n + 1);
          }}
        />
      )}
    </main>
  );
}

export default function NewBookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="text-[13px] text-[#7a756d]">Loading calendar…</p>
        </div>
      }
    >
      <BookContent />
    </Suspense>
  );
}
