"use client";

import { TripLot, FareOption } from "@/types";
import { TripRow } from "./TripRow";

interface TripGridProps {
    trips: TripLot[];
    selectedFareId: string | null;
    onSelectFare: (trip: TripLot, fare: FareOption) => void;
}

export function TripGrid({ trips, selectedFareId, onSelectFare }: TripGridProps) {
    // Column Headers
    const renderHeaders = () => (
        <div className="grid grid-cols-[300px_1fr_1fr_1fr] bg-gray-100 border-b border-gray-200 font-semibold text-sm text-gray-700 sticky top-[72px] z-40 shadow-sm">
            <div className="p-3 text-center">Chuyến đi</div>
            <div className="p-3 text-center border-l border-gray-200 bg-amber-50 text-amber-900">Full Truck</div>
            <div className="p-3 text-center border-l border-gray-200">LTL Standard</div>
            <div className="p-3 text-center border-l border-gray-200">LTL Economy</div>
        </div>
    );

    return (
        <div className="bg-white shadow border border-gray-200 rounded-lg overflow-hidden">
            {renderHeaders()}
            <div className="divide-y divide-gray-100">
                {trips.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">Không tìm thấy chuyến nào cho ngày này.</div>
                ) : (
                    trips.map(trip => (
                        <TripRow
                            key={trip.id}
                            trip={trip}
                            selectedFareId={selectedFareId}
                            onSelectFare={(fare) => onSelectFare(trip, fare)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
