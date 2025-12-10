import React, { useState } from 'react';
import { Task, formatDateKey, getTodayKey } from '../types';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  selectedDay: string; // Format: YYYY-MM-DD
  onSelectDay: (day: string) => void;
  tasks: Task[];
}

export const Calendar: React.FC<CalendarProps> = ({ selectedDay, onSelectDay, tasks }) => {
  // State for the currently viewed month (not necessarily the selected date)
  const [viewDate, setViewDate] = useState(() => {
    // If selectedDay is available, start view there, otherwise today
    return selectedDay ? new Date(selectedDay) : new Date();
  });

  const todayKey = getTodayKey();
  
  // Helpers for Calendar Logic
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    // JS getDay(): 0 = Sunday, 1 = Monday. We want Monday=0, Sunday=6
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const changeMonth = (increment: number) => {
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() + increment);
    setViewDate(newDate);
  };

  // Generate days for grid
  const daysInMonth = getDaysInMonth(viewDate);
  const startPadding = getFirstDayOfMonth(viewDate);
  const totalSlots = Math.ceil((daysInMonth + startPadding) / 7) * 7;

  // Task indicators map
  const taskCounts: Record<string, number> = {};
  tasks.forEach(t => {
    if (!t.yapildi) {
      taskCounts[t.gun] = (taskCounts[t.gun] || 0) + 1;
    }
  });

  const monthNames = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", 
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* App Header in Side Panel */}
      <div className="p-6 border-b flex items-center gap-3">
        <div className="p-2 bg-primary-50 rounded-lg">
          <CalendarDays className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Ajandanız</h1>
          <p className="text-xs text-gray-500 font-medium">Tarih Seçimi</p>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between px-4 py-4">
        <button 
          onClick={() => changeMonth(-1)}
          className="p-1 hover:bg-gray-100 rounded-full text-gray-600"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-semibold text-gray-800">
          {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
        </span>
        <button 
          onClick={() => changeMonth(1)}
          className="p-1 hover:bg-gray-100 rounded-full text-gray-600"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-7 px-4 mb-2">
        {["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pa"].map(day => (
          <div key={day} className="text-center text-xs font-medium text-gray-400">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 px-4 gap-y-2 gap-x-1 flex-1 overflow-y-auto content-start">
        {Array.from({ length: totalSlots }).map((_, index) => {
          const dayNumber = index - startPadding + 1;
          const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
          
          if (!isCurrentMonth) {
            return <div key={index} className="h-10" />;
          }

          // Construct date string for this specific cell
          const cellDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), dayNumber);
          const cellKey = formatDateKey(cellDate);
          
          const isSelected = selectedDay === cellKey;
          const isToday = todayKey === cellKey;
          const isPast = cellKey < todayKey;
          const hasTask = taskCounts[cellKey] > 0;

          return (
            <button
              key={cellKey}
              onClick={() => !isPast && onSelectDay(cellKey)}
              disabled={isPast}
              className={`
                h-10 w-full flex flex-col items-center justify-center rounded-lg relative transition-all
                ${isPast 
                  ? 'text-gray-300 cursor-not-allowed bg-gray-50' // Style for past dates
                  : 'hover:bg-primary-50 cursor-pointer text-gray-700'
                }
                ${isSelected && !isPast ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md transform scale-105 z-10' : ''}
                ${isToday && !isSelected ? 'ring-1 ring-primary-500 font-bold text-primary-600' : ''}
              `}
            >
              <span className="text-sm">{dayNumber}</span>
              
              {/* Task Indicator Dot */}
              {!isSelected && hasTask && !isPast && (
                <span className="absolute bottom-1 w-1 h-1 bg-primary-500 rounded-full"></span>
              )}
              {isSelected && hasTask && (
                <span className="absolute bottom-1 w-1 h-1 bg-white/70 rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t bg-gray-50 space-y-2">
        <div className="flex items-center gap-2 text-xs text-gray-500">
           <div className="w-2 h-2 rounded-full bg-primary-600"></div>
           <span>Seçili Gün</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
           <div className="w-2 h-2 rounded-full border border-primary-500"></div>
           <span>Bugün</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
           <div className="w-2 h-2 rounded-full bg-gray-200"></div>
           <span>Geçmiş (Kilitli)</span>
        </div>
        <div className="pt-2 text-xs text-center text-gray-400">
          © 2024 Agün Satranç
        </div>
      </div>
    </div>
  );
};