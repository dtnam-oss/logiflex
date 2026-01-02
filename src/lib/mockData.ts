import { TripLot, FareOption, DaySummary } from "@/types";
import { addDays, format } from "date-fns";

export const MOCK_DAYS: DaySummary[] = Array.from({ length: 7 }).map((_, i) => {
    const date = addDays(new Date(), i - 1); // Start from yesterday
    return {
        date: format(date, "yyyy-MM-dd"),
        minPriceVnd: 1200000 + Math.floor(Math.random() * 500000),
    };
});

export const FARE_OPTIONS_TEMPLATE: FareOption[] = [
    {
        id: "opt_ftl",
        code: "FTL",
        label: "Full Truck",
        basePriceVnd: 0, // Will be set per trip
        isAvailable: true,
    },
    {
        id: "opt_ltl_std",
        code: "LTL_STANDARD",
        label: "LTL Standard",
        basePriceVnd: 0,
        isAvailable: true,
    },
    {
        id: "opt_ltl_eco",
        code: "LTL_ECONOMY",
        label: "LTL Economy",
        basePriceVnd: 0,
        isAvailable: true,
    },
];

export const MOCK_TRIPS: TripLot[] = [
    {
        id: "trip_1",
        origin: "Hà Nội",
        destination: "Hồ Chí Minh",
        departureTime: "2024-05-20T08:00:00",
        arrivalTime: "2024-05-22T18:00:00",
        carrierName: "LogiTrans Express",
        vehicleType: "Truck 15T",
        capacityVolume: 45,
        availableVolume: 18,
        isSoldOut: false,
    },
    {
        id: "trip_2",
        origin: "Hà Nội",
        destination: "Hồ Chí Minh",
        departureTime: "2024-05-20T14:00:00",
        arrivalTime: "2024-05-23T06:00:00",
        carrierName: "VietCargo",
        vehicleType: "Container 40ft",
        capacityVolume: 65,
        availableVolume: 0, // Sold out
        isSoldOut: true,
    },
    {
        id: "trip_3",
        origin: "Hà Nội",
        destination: "Hồ Chí Minh",
        departureTime: "2024-05-20T20:00:00",
        arrivalTime: "2024-05-23T10:00:00",
        carrierName: "FastWheels",
        vehicleType: "Truck 8T",
        capacityVolume: 25,
        availableVolume: 5,
        isSoldOut: false,
    },
];

// Helper to generate fare options for a trip with some randomness
export function getFaresForTrip(tripId: string): FareOption[] {
    const base = 1500000;
    return FARE_OPTIONS_TEMPLATE.map((opt) => ({
        ...opt,
        id: `${tripId}_${opt.code}`,
        basePriceVnd:
            opt.code === "FTL"
                ? base * 10
                : opt.code === "LTL_STANDARD"
                    ? base
                    : base * 0.8,
        isAvailable: tripId !== "trip_2", // Mock availability logic
    }));
}
