'use client';

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { CheckCircle } from 'lucide-react';

interface TimeSlotsProps {
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  onSlotCancel?: (time: string) => void;
  bookedSlots?: string[];
  isLoading?: boolean;
  showSuccess?: boolean;
  onCloseSuccess?: () => void;
}

export function TimeSlots({ selectedTime, onTimeSelect, onSlotCancel, bookedSlots = [], isLoading = false, showSuccess = false, onCloseSuccess }: TimeSlotsProps) {
  const [cancellingSlot, setCancellingSlot] = React.useState<string | null>(null);

  // Generate slots from 9:00 AM to 5:00 PM
  const slots = [
    "09:00", "09:30", "10:00", "10:30", 
    "11:00", "11:30", "13:00", "13:30", 
    "14:00", "14:30", "15:00", "15:30", 
    "16:00", "16:30", "17:00"
  ];

  return (
    <div className="bg-card border border-card-border rounded-3xl p-4 shadow-2xl h-full flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-center mb-3 flex-none">
        <h3 className="text-lg font-bold text-white">Available Time</h3>
        {/* Removed text indicator for cleaner UI */}
      </div>
      
      <div className="grid grid-cols-3 grid-rows-5 gap-2 flex-1 relative min-h-0">
        {isLoading && (
          <div className="absolute inset-0 bg-card/50 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        {slots.map((time) => {
          const isBooked = bookedSlots.some(slot => String(slot).trim() === time);
          return (
            <button
              key={time}
              onClick={() => {
                if (isBooked) {
                  setCancellingSlot(time);
                } else {
                  onTimeSelect(time);
                }
              }}
              disabled={isLoading}
              className={cn(
                "w-full h-full rounded-xl text-xs font-medium transition-all duration-200 border flex items-center justify-center",
                selectedTime === time
                  ? "bg-primary border-primary text-white shadow-[0_4px_14px_0_rgba(239,68,68,0.39)] transform scale-105"
                  : isBooked
                    ? "bg-[#1e293b] border-[#1e293b] text-gray-500 cursor-pointer hover:bg-[#2a3649]"
                    : "bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/10 hover:text-white"
              )}
            >
              {time}
            </button>
          );
        })}
      </div>

      {cancellingSlot && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-3xl">
          <div className="bg-[#0f172a] border border-white/10 p-4 rounded-2xl shadow-2xl w-[200px] text-center transform scale-100 animate-in fade-in zoom-in duration-200">
            <h4 className="text-white text-sm font-semibold mb-3">Cancel Booking?</h4>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => {
                  if (onSlotCancel) onSlotCancel(cancellingSlot);
                  setCancellingSlot(null);
                }}
                className="px-4 py-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-xs font-medium transition-colors"
              >
                Yes
              </button>
              <button
                onClick={() => setCancellingSlot(null)}
                className="px-4 py-1.5 rounded-lg bg-white/10 text-gray-300 hover:bg-white/20 text-xs font-medium transition-colors"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="p-4 w-full flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-3 text-primary">
              <CheckCircle className="w-6 h-6" />
            </div>
            
            <h4 className="text-lg font-bold text-white mb-2">Booking Confirmed!</h4>
            <p className="text-xs text-gray-400 mb-4 max-w-[200px]">
              Your reservation has been successfully saved.
            </p>
            
            <button 
                onClick={onCloseSuccess}
                className="bg-primary hover:bg-primary-hover text-white text-xs font-bold py-2 px-6 rounded-lg transition-all hover:scale-105 shadow-[0_4px_14px_0_rgba(239,68,68,0.39)]"
              >
                Confirm
              </button>
          </div>
        </div>
      )}
    </div>
  );
}
