"use client";

import { useState } from "react";
import { FreightSearchHeader } from "@/components/booking/FreightSearchHeader";
import { DayTabs } from "@/components/booking/DayTabs";
import { TripGrid } from "@/components/booking/TripGrid";
import { BookingSummaryPanel } from "@/components/booking/BookingSummaryPanel";
import { MOCK_DAYS, MOCK_TRIPS } from "@/lib/mockData";
import { TripLot, FareOption } from "@/types";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(MOCK_DAYS[1].date); // Default to tomorrow
  const [selectedTrip, setSelectedTrip] = useState<TripLot | null>(null);
  const [selectedFare, setSelectedFare] = useState<FareOption | null>(null);

  // Mock filter logic: In real app, we'd fetch trips for selectedDate
  // For demo, we just use MOCK_TRIPS always, but we could filter if we had date in mock data matching
  const trips = MOCK_TRIPS;

  const handleSelectFare = (trip: TripLot, fare: FareOption) => {
    setSelectedTrip(trip);
    setSelectedFare(fare);
  };

  const selectedFareId = selectedFare ? selectedFare.id : null;

  return (
    <div className="min-h-screen pb-20">
      <FreightSearchHeader />

      <DayTabs
        days={MOCK_DAYS}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left/Center: Booking Grid */}
          <div className="flex-1">
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-4 text-sm text-blue-800 flex flex-col md:flex-row justify-between items-center gap-2">
              <span>
                <strong>Kết quả tìm kiếm:</strong> {trips.length} chuyến đi có sẵn
              </span>
              <span className="text-xs text-blue-600">*Giá chưa bao gồm VAT</span>
            </div>

            <TripGrid
              trips={trips}
              selectedFareId={selectedFareId}
              onSelectFare={handleSelectFare}
            />
          </div>

          {/* Right: Summary Panel - Hidden on small screens? Or sticky? */}
          {/* Vietjet shows it on right on desktop. */}
          <div className="lg:w-[320px] shrink-0">
            <BookingSummaryPanel
              selectedTrip={selectedTrip}
              selectedFare={selectedFare}
              volume={5} // Mock requested volume
            />
          </div>

        </div>
      </main>
    </div>
  );
}
