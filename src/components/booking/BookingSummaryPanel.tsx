"use client";

import { TripLot, FareOption } from "@/types";
import { format, parseISO } from "date-fns";
import { ArrowRight, MapPin, Package, Truck, Info } from "lucide-react";

interface BookingSummaryPanelProps {
    selectedTrip: TripLot | null;
    selectedFare: FareOption | null;
    volume: number;
}

export function BookingSummaryPanel({ selectedTrip, selectedFare, volume }: BookingSummaryPanelProps) {
    if (!selectedTrip || !selectedFare) {
        return (
            <div className="bg-gray-50 p-6 rounded-lg border border-dashed border-gray-300 h-fit text-center">
                <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <Truck className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-gray-900 font-medium">Chưa chọn chuyến</h3>
                <p className="text-sm text-gray-500 mt-1">Vui lòng chọn giờ khởi hành và gói cước để tiếp tục.</p>
            </div>
        );
    }

    const basePrice = selectedFare.basePriceVnd;
    const surcharge = basePrice * 0.1; // Mock surcharge
    const total = basePrice + surcharge;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden sticky top-24">
            <div className="bg-red-600 px-4 py-3 text-white font-bold flex items-center gap-2">
                Thông tin đặt chỗ
            </div>

            <div className="p-4 space-y-4">
                {/* Route Info */}
                <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                        <MapPin className="w-4 h-4 text-red-500" />
                        <span>Hành trình</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded">
                        <span className="font-bold">{selectedTrip.origin}</span>
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                        <span className="font-bold">{selectedTrip.destination}</span>
                    </div>
                </div>

                {/* Time Info */}
                <div>
                    <div className="flex justify-between items-center text-sm mb-1">
                        <span className="text-gray-500">Ngày đi:</span>
                        <span className="font-medium">{format(parseISO(selectedTrip.departureTime), "dd/MM/yyyy")}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Giờ đi:</span>
                        <span className="font-bold text-gray-900">{format(parseISO(selectedTrip.departureTime), "HH:mm")}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-500 mt-1 pl-2 border-l-2 border-gray-200">
                        <span>{selectedTrip.carrierName} ({selectedTrip.vehicleType})</span>
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Package Info */}
                <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                        <Package className="w-4 h-4 text-amber-500" />
                        <span>Gói cước & Hàng hoá</span>
                    </div>
                    <div className="bg-amber-50 border border-amber-100 rounded p-2 text-sm space-y-1">
                        <div className="flex justify-between font-bold text-amber-900">
                            <span>{selectedFare.label}</span>
                        </div>
                        <div className="flex justify-between text-amber-800">
                            <span>Khối lượng:</span>
                            <span>{volume} m³</span>
                        </div>
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                        <span>Giá cước:</span>
                        <span>{basePrice.toLocaleString('vi-VN')} đ</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <div className="flex items-center gap-1 cursor-help hover:text-gray-800">
                            <span>Phụ phí:</span>
                            <Info className="w-3 h-3" />
                        </div>
                        <span>{surcharge.toLocaleString('vi-VN')} đ</span>
                    </div>
                </div>

                {/* Total */}
                <div className="bg-gray-50 -mx-4 -mb-4 p-4 border-t border-gray-200 mt-4">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-gray-900">Tổng tiền:</span>
                        <span className="text-xl font-bold text-red-600">{total.toLocaleString('vi-VN')} VND</span>
                    </div>
                    <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md transition-all active:transform active:scale-[0.98]">
                        Tiếp tục
                    </button>
                </div>

            </div>
        </div>
    );
}
