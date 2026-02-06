'use client';

import React, { useState } from 'react';

interface BookingFormProps {
  onSubmit: (data: { name: string; phone: string; notes: string }) => void;
  selectedDate: Date | null;
  selectedTime: string | null;
}

export function BookingForm({ onSubmit, selectedDate, selectedTime }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isReady = selectedDate && selectedTime;

  return (
    <div className="bg-card border border-card-border rounded-3xl p-4 shadow-2xl w-full">
      <h3 className="text-lg font-bold text-white mb-3">Your Details</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-[10px] font-semibold text-gray-500 mb-1 uppercase tracking-wider">Full Name *</label>
          <input 
            type="text" 
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="John Doe"
            className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-gray-500 mb-1 uppercase tracking-wider">Phone Number *</label>
          <input 
            type="tel" 
            required
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            placeholder="+1 234 567 890"
            className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-gray-500 mb-1 uppercase tracking-wider">Notes (Optional)</label>
          <textarea 
            rows={2}
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            placeholder="Any special requests..."
            className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
          />
        </div>
        
        <button 
          type="submit"
          disabled={!isReady}
          className={`w-full font-bold py-3 rounded-xl shadow-lg transition-all transform duration-200 mt-1 text-sm
            ${isReady 
              ? "bg-primary hover:bg-primary-hover text-white hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_14px_0_rgba(239,68,68,0.39)]" 
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
            }`}
        >
          {isReady ? "Confirm Reservation" : "Select Date & Time"}
        </button>
      </form>
    </div>
  );
}
