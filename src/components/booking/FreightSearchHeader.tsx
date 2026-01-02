"use client";

import { Search, Calendar, Truck, ArrowRight } from "lucide-react";
import { useState } from "react";

export function FreightSearchHeader() {
    const [origin, setOrigin] = useState("Hà Nội");
    const [destination, setDestination] = useState("Hồ Chí Minh");

    return (
        <div className="bg-white border-b border-gray-200 shadow-sm py-4 px-6 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4 text-sm">

                {/* Route */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 min-w-[300px]">
                    <div className="flex-1 px-2 font-medium text-gray-900">{origin}</div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className="flex-1 px-2 font-medium text-gray-900">{destination}</div>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 min-w-[180px] cursor-pointer hover:bg-gray-200 transition">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-900">20/05/2024</span>
                </div>

                {/* Volume & Type */}
                <div className="flex-1 flex gap-4">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 flex-1">
                        <Truck className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-900">LTL (Ghép)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2 flex-1">
                        <span className="text-gray-500">Volume:</span>
                        <span className="font-bold text-gray-900">5 m³</span>
                    </div>
                </div>

                {/* Search Button */}
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2 h-10 transition-colors shadow-sm">
                    <Search className="w-4 h-4" />
                    Tìm chuyến
                </button>

            </div>
        </div>
    );
}
