'use client';

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { History, User, Phone, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface Booking {
  id: string;
  name: string;
  phone: string;
  booking_date: string;
  booking_time: string;
  created_at: string;
}

export function BookingHistory({ refreshTrigger }: { refreshTrigger?: number }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await fetch('/api/bookings?mode=history', {
          cache: 'no-store'
        });
        if (response.ok) {
          const data = await response.json();
          setBookings(data.bookings || []);
        }
      } catch (error) {
        console.error('Failed to fetch booking history', error);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchHistory, 10000);
    return () => clearInterval(interval);
  }, [refreshTrigger]); // Added refreshTrigger to dependency array

  return (
    <div className="bg-card border border-card-border rounded-3xl p-5 shadow-2xl h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 flex-none">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          History
        </h3>
        <div className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-full">
          Live
        </div>
      </div>

      <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
        {loading ? (
          <div className="flex justify-center py-4">
             <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : bookings.length === 0 ? (
          <p className="text-gray-500 text-xs text-center py-4">No bookings yet.</p>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="bg-white/5 rounded-lg p-2.5 border border-white/5 hover:border-white/10 transition-colors flex items-center justify-between gap-2 group">
              <div className="flex items-center gap-3 overflow-hidden">
                 <div className="flex items-center gap-1.5 min-w-fit">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span className="text-sm font-medium text-white truncate max-w-[80px] sm:max-w-[100px]">{booking.name}</span>
                 </div>

                 <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 border-l border-white/10 pl-3">
                    <CalendarIcon className="w-3 h-3" />
                    <span>{format(new Date(booking.booking_date), 'MM/dd')}</span>
                 </div>

                 <div className="flex items-center gap-1.5 text-xs text-gray-400 border-l border-white/10 pl-3">
                    <Clock className="w-3 h-3" />
                    <span>{booking.booking_time}</span>
                 </div>
              </div>
              
              <div className="text-[10px] text-gray-600 group-hover:text-gray-500 transition-colors">
                 {format(new Date(booking.created_at), 'MM/dd HH:mm')}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
