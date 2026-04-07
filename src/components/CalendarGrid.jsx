import React from "react";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import DayCell from "./DayCell";
import { styles } from "../styles/calendarStyles";

const CalendarGrid = ({ currentDate, range, setRange, isDragging, setIsDragging }) => {
  const monthStart = startOfMonth(currentDate);
  const days = eachDayOfInterval({
    start: startOfWeek(monthStart),
    end: endOfWeek(endOfMonth(monthStart)),
  });

  const startSelection = (day) => {
    setRange({ start: day, end: null });
    setIsDragging(true);
  };

  const updateSelection = (day) => {
    if (!isDragging) return;
    setRange((prev) => ({ ...prev, end: day }));
  };

  return (
    <div
      className="w-full"
      onPointerUp={() => setIsDragging(false)}
      onPointerLeave={() => setIsDragging(false)}
    >
      <div className="grid grid-cols-7 gap-2 mb-4">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <div key={d} className={styles.dayHeader}>
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, i) => (
          <DayCell
            key={i}
            day={day}
            currentDate={currentDate}
            range={range}
            onPointerDown={startSelection}
            onPointerEnter={updateSelection}
          />
        ))}
      </div>
    </div>
  );
};
export default CalendarGrid;
