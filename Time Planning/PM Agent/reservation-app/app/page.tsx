'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar } from './components/Calendar';
import { TimeSlots } from './components/TimeSlots';
import { BookingForm } from './components/BookingForm';
import { BookingHistory } from './components/BookingHistory';
import { format } from 'date-fns';
import { Activity, Clock, ShieldCheck, CheckCircle } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshHistoryTrigger, setRefreshHistoryTrigger] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formResetKey, setFormResetKey] = useState(0);

  const fetchBookedSlots = async () => {
    if (selectedDate) {
      setIsLoading(true);
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      try {
        const response = await fetch(`/api/bookings?date=${dateStr}`, {
          cache: 'no-store',
          headers: {
            'Pragma': 'no-cache',
            'Cache-Control': 'no-cache'
          }
        });
        if (response.ok) {
          const data = await response.json();
          setBookedSlots(data.bookedSlots || []);
        }
      } catch (error) {
        console.error('Failed to fetch booked slots', error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setBookedSlots([]);
    }
  };

  useEffect(() => {
    fetchBookedSlots();
    setSelectedTime(null);
  }, [selectedDate]);

  const handleBooking = async (data: { name: string; phone: string; notes: string }) => {
    if (!selectedDate || !selectedTime) return;

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          date: format(selectedDate, 'yyyy-MM-dd'),
          time: selectedTime,
        }),
      });

      if (response.ok) {
        // Show success modal and refresh data
        setShowSuccess(true);
        setRefreshHistoryTrigger(prev => prev + 1);
        await fetchBookedSlots();
      } else {
        alert('Failed to submit booking. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('An error occurred. Please try again.');
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setSelectedTime(null);
    setFormResetKey(prev => prev + 1);
  };

  const handleCancelBooking = async (time: string) => {
    if (!selectedDate) return;

    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const response = await fetch(`/api/bookings?date=${dateStr}&time=${time}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh booked slots and history
        await fetchBookedSlots();
        setRefreshHistoryTrigger(prev => prev + 1);
        if (selectedTime === time) {
          setSelectedTime(null);
        }
      } else {
        alert('Failed to cancel booking.');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('An error occurred.');
    }
  };

  return (
    <main className="h-[66vh] overflow-hidden bg-background p-4 md:p-6 flex flex-col items-center justify-center border-b border-white/10">
      <div className="max-w-7xl w-full flex-1 flex flex-col min-h-0">
        {/* Header Section */}
        <header className="mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4 flex-none">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-primary font-bold tracking-widest text-[10px] uppercase">Live Reservation System</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-1">
              Book Session
            </h1>
            <p className="text-gray-500 text-sm max-w-md">
              Select your preferred date and time slot to schedule a consultation.
            </p>
          </div>

          {/* Stats / Badges */}
          <div className="flex gap-3">
             <div className="bg-card border border-card-border px-4 py-2 rounded-xl flex items-center gap-2">
                <div className="p-1.5 bg-white/5 rounded-lg text-primary">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-medium uppercase">Duration</div>
                  <div className="text-white font-bold text-sm">30 Min</div>
                </div>
             </div>
             <div className="bg-card border border-card-border px-4 py-2 rounded-xl flex items-center gap-2">
                <div className="p-1.5 bg-white/5 rounded-lg text-green-500">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-medium uppercase">Status</div>
                  <div className="text-white font-bold text-sm">Available</div>
                </div>
             </div>
          </div>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
          
          {/* Left Column: Calendar & History (4 cols) */}
          <div className="lg:col-span-4 space-y-4 flex flex-col h-full min-h-0">
            <div className="flex-none">
              <Calendar 
                selectedDate={selectedDate} 
                onDateSelect={setSelectedDate} 
              />
            </div>
            
            {/* Booking History */}
            <div className="flex-1 min-h-0">
               <BookingHistory refreshTrigger={refreshHistoryTrigger} />
            </div>
          </div>

          {/* Middle Column (Time Slots) */}
          <div className="lg:col-span-4 h-full min-h-0">
            <TimeSlots 
              selectedTime={selectedTime}
              onTimeSelect={setSelectedTime}
              onSlotCancel={handleCancelBooking}
              bookedSlots={bookedSlots}
              isLoading={isLoading}
              showSuccess={showSuccess}
              onCloseSuccess={handleCloseSuccess}
            />
          </div>

          {/* Right Column (Form/Help) */}
          <div className="lg:col-span-4 h-full flex flex-col min-h-0">
             <BookingForm 
               key={formResetKey}
               selectedDate={selectedDate}
               selectedTime={selectedTime}
               onSubmit={handleBooking}
             />
             
             {/* Info Card */}
             <div className="mt-4 bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 rounded-3xl p-6 flex-1 flex flex-col justify-center">
                <h4 className="text-white font-bold mb-2 text-lg">Need Help?</h4>
                <p className="text-sm text-gray-400 mb-4">
                  If you can't find a suitable time slot, please contact our support team directly.
                </p>
                <button className="text-primary text-sm font-bold hover:underline self-start">Contact Support &rarr;</button>
             </div>
          </div>
        </div>
      </div>

    </main>
  );
}
