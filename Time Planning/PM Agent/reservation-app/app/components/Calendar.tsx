'use client';

import React, { useState } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, isToday } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

export function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const onNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const onPrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-6">
        <button onClick={onPrevMonth} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-lg font-bold text-white tracking-wide">
          {format(currentMonth, 'MMMM yyyy')}
        </span>
        <button onClick={onNextMonth} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    let startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div className="text-center text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wider" key={i}>
          {format(addDays(startDate, i), 'EEEEEE')}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        
        const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isTodayDate = isToday(day);

        days.push(
          <div
            className={cn(
              "h-10 flex items-center justify-center relative",
              !isCurrentMonth && "opacity-20 pointer-events-none" // Fade out and disable non-current month
            )}
            key={day.toString()}
          >
            <button
              onClick={() => onDateSelect(cloneDay)}
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200",
                isSelected 
                  ? "bg-primary text-white shadow-[0_4px_14px_0_rgba(239,68,68,0.39)] transform scale-105" 
                  : "text-gray-300 hover:bg-white/10 hover:text-white",
                isTodayDate && !isSelected && "text-primary font-bold border border-primary/30"
              )}
            >
              {formattedDate}
            </button>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="space-y-1">{rows}</div>;
  };

  return (
    <div className="bg-card border border-card-border rounded-3xl p-6 w-full shadow-2xl">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </div>
  );
}
