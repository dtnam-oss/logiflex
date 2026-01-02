"use client";

import { DaySummary } from "@/types";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DayTabsProps {
    days: DaySummary[];
    selectedDate: string;
    onSelectDate: (date: string) => void;
}

export function DayTabs({ days, selectedDate, onSelectDate }: DayTabsProps) {
    return (
        <div className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto flex items-stretch">
                <div className="border-r border-gray-200 p-2 flex items-center justify-center w-12 hover:bg-gray-50 cursor-pointer text-gray-400 hover:text-gray-600 transition">
                    <ChevronLeft className="w-6 h-6" />
                </div>

                <div className="flex-1 flex overflow-x-auto no-scrollbar scroll-smooth">
                    {days.map((day) => {
                        const isSelected = day.date === selectedDate;
                        const isPast = new Date(day.date) < new Date(new Date().setHours(0, 0, 0, 0));
                        // Format nice date string, e.g., "Th 2, 20/05"
                        // Note: date-fns format needs locale for Vietnamese, but let's stick to simple EN or basic format for now to avoid locale imports complexity unless requested.
                        // Using simple formatting for now. 
                        const dateObj = parseISO(day.date);
                        const dayStr = format(dateObj, "dd/MM");
                        const dayOfWeek = format(dateObj, "EEE");

                        return (
                            <button
                                key={day.date}
                                onClick={() => !isPast && onSelectDate(day.date)}
                                disabled={isPast}
                                className={cn(
                                    "flex-1 min-w-[100px] py-3 px-2 flex flex-col items-center justify-center border-r border-gray-100 transition-colors relative",
                                    isSelected ? "bg-amber-50" : "bg-white hover:bg-gray-50",
                                    isPast && "opacity-50 cursor-not-allowed bg-gray-50"
                                )}
                            >
                                {isSelected && (
                                    <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500" />
                                )}
                                <div className={cn("text-xs font-semibold mb-1 uppercase", isSelected ? "text-amber-700" : "text-gray-500")}>
                                    {dayOfWeek} {dayStr}
                                </div>
                                <div className={cn("text-sm font-bold", isSelected ? "text-red-600" : "text-gray-900")}>
                                    {day.minPriceVnd ? `${(day.minPriceVnd / 1000000).toFixed(1)}Tr` : '--'}
                                </div>
                            </button>
                        );
                    })}
                </div>

                <div className="border-l border-gray-200 p-2 flex items-center justify-center w-12 hover:bg-gray-50 cursor-pointer text-gray-400 hover:text-gray-600 transition">
                    <ChevronRight className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
}
