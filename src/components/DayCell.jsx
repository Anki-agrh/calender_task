import React from "react";
import { format, isSameDay, isSameMonth, isWithinInterval, isWeekend } from "date-fns";

const DayCell = ({ day, currentDate, range, onPointerDown, onPointerEnter }) => {
  const { start, end } = range;
  
  // Logic for Range States
  const isStart = start && isSameDay(day, start);
  const isEnd = end && isSameDay(day, end);
  const inRange = start && end && isWithinInterval(day, { 
    start: start < end ? start : end, 
    end: start < end ? end : start 
  });
  
  const isCurrentMonth = isSameMonth(day, currentDate);
  const isSatSun = isWeekend(day);
  const isToday = isSameDay(day, new Date());

  return (
    <div 
      className="relative aspect-square w-full flex items-center justify-center p-[2px]" 
      onPointerEnter={() => onPointerEnter(day)}
    >
      {/* 🟢 THE RANGE BRIDGE: Flat background that connects the dates */}
      {inRange && (
        <div className={`
          absolute inset-y-[6px] left-0 right-0 bg-blue-50 z-0
          ${isStart ? "rounded-l-full left-2" : ""} 
          ${isEnd ? "rounded-r-full right-2" : ""}
        `} />
      )}
      
      <button
        type="button"
        onPointerDown={(e) => {
          e.preventDefault();
          onPointerDown(day);
        }}
        className={`
          relative z-10 w-full h-full flex items-center justify-center text-[13px] font-bold transition-all duration-200 rounded-xl
          ${!isCurrentMonth ? "text-slate-200 opacity-50" : "text-slate-700"}
          ${isStart || isEnd ? "bg-[#3b82f6] text-white shadow-lg shadow-blue-200 scale-105" : "hover:bg-slate-100"}
          ${inRange && !isStart && !isEnd ? "text-blue-600 font-black" : ""}
          ${isSatSun && isCurrentMonth && !isStart && !isEnd ? "text-orange-500" : ""}
          ${isToday && !isStart && !isEnd ? "ring-2 ring-blue-100 border border-blue-200" : ""}
        `}
      >
        {format(day, "d")}
        
        {/* Subtle dot indicator for 'Today' if not selected */}
        {isToday && !isStart && !isEnd && (
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />
        )}
      </button>
    </div>
  );
};

export default DayCell;