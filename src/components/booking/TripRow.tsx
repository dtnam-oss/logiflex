"use client";

import { TripLot, FareOption } from "@/types";
import { cn } from "@/lib/utils";
import { format, parseISO, differenceInHours } from "date-fns";
import { ArrowRight, Truck } from "lucide-react";
import { FareCell } from "./FareCell";
import { getFaresForTrip } from "@/lib/mockData"; // In real app, this would be passed down or fetched

interface TripRowProps {
    trip: TripLot;
    selectedFareId: string | null;
    onSelectFare: (fare: FareOption) => void;
}

export function TripRow({ trip, selectedFareId, onSelectFare }: TripRowProps) {
    const fares = getFaresForTrip(trip.id);

    const dep = parseISO(trip.departureTime);
    const arr = parseISO(trip.arrivalTime);
    const duration = differenceInHours(arr, dep);

    return (
        <div className={cn(
            "grid grid-cols-[300px_1fr_1fr_1fr] border-b border-gray-200 hover:bg-neutral-50 transition-colors",
            selectedFareId?.startsWith(trip.id) && "bg-neutral-50"
        )}>
            {/* Flight/Trip Info Column */}
            <div className="p-4 flex flex-col justify-center border-r border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                    <div className="text-2xl font-bold text-gray-900">{format(dep, "HH:mm")}</div>
                    <div className="h-[1px] flex-1 bg-gray-300 relative mx-2">
                        <ArrowRight className="w-3 h-3 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                    <div className="text-xl font-medium text-gray-500">{format(arr, "HH:mm")}</div>
                </div>

                <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                    <span>{trip.origin}</span>
                    <span>{trip.destination}</span>
                </div>

                <div className="flex items-center gap-2 mt-auto">
                    <div className="bg-blue-100 p-1.5 rounded text-blue-700">
                        <Truck className="w-4 h-4" />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-gray-900">{trip.carrierName}</div>
                        <div className="text-xs text-gray-500">{trip.vehicleType}</div>
                    </div>
                </div>
                {trip.isSoldOut && (
                    <span className="inline-block mt-2 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded w-fit">
                        Đã hết chỗ
                    </span>
                )}
            </div>

            {/* Fare Columns */}
            {fares.map((fare) => (
                <FareCell
                    key={fare.id}
                    fare={fare}
                    availableVolume={trip.availableVolume}
                    capacityVolume={trip.capacityVolume}
                    isSelected={selectedFareId === fare.id}
                    onSelect={() => onSelectFare(fare)}
                />
            ))}
        </div>
    );
}
