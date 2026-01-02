export type TripLot = {
    id: string;
    origin: string;
    destination: string;
    departureTime: string; // ISO string
    arrivalTime: string;   // ISO string
    carrierName: string;
    vehicleType: string;
    capacityVolume: number;   // m3
    availableVolume: number;  // m3
    isSoldOut: boolean;
};

export type ServiceType = 'FTL' | 'LTL_STANDARD' | 'LTL_ECONOMY';

export type FareOption = {
    id: string;
    code: ServiceType;
    label: string;
    basePriceVnd: number;
    isAvailable: boolean;
};

export type DaySummary = {
    date: string; // YYYY-MM-DD
    minPriceVnd: number | null;
};
