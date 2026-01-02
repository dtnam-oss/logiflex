"use client";

import { FareOption } from "@/types";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface FareCellProps {
    fare: FareOption;
    isSelected: boolean;
    onSelect: () => void;
    availableVolume: number;
    capacityVolume: number;
}

export function FareCell({ fare, isSelected, onSelect, availableVolume, capacityVolume }: FareCellProps) {
    // If no volume available or fare not available
    const isDisabled = !fare.isAvailable || availableVolume <= 0;

    // Calculate fill percentage for visual cue (inverted: less available = more filled bar usually, but let's show available ratio)
    // Or better, just show a simple status.

    return (
        <div
            onClick={() => !isDisabled && onSelect()}
            className={cn(
                "p-3 h-full min-h-[100px] border-r border-gray-200 transition-all cursor-pointer flex flex-col justify-between relative group",
                isSelected ? "bg-red-50 ring-2 ring-inset ring-red-500 z-10" : "hover:bg-gray-50",
                isDisabled && "bg-gray-100 cursor-not-allowed opacity-60 hover:bg-gray-100 ring-0"
            )}
        >
            {isSelected && (
                <div className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5">
                    <Check className="w-3 h-3" />
                </div>
            )}

            <div className="text-right">
                <div className={cn("text-lg font-bold", isDisabled ? "text-gray-400" : "text-gray-900")}>
                    {isDisabled ? 'Hết chỗ' : `${(fare.basePriceVnd / 1000).toLocaleString('vi-VN')}k`}
                </div>
                {!isDisabled && (
                    <div className="text-xs text-gray-500 mt-1">
                        vnd
                    </div>
                )}
            </div>

            {!isDisabled && (
                <div className="mt-2">
                    <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-gray-500">Còn lại</span>
                        <span className="font-medium text-green-700">{availableVolume} m³</span>
                    </div>
                    {/* Mini progress bar */}
                    <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className={cn("h-full rounded-full", availableVolume < 10 ? "bg-amber-500" : "bg-green-500")}
                            style={{ width: `${(availableVolume / capacityVolume) * 100}%` }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
