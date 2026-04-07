import React, { useMemo, useState } from "react";
import { format, addMonths, subMonths, startOfMonth } from "date-fns";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";
import CalendarHero from "./CalendarHero";
import defaultHero from "../assets/hero.png"; 

const themePalette = [
  { id: 'blue', bg: '#3b82f6', accent: '#dbeafe', text: '#1d4ed8' },
  { id: 'green', bg: '#10b981', accent: '#d1fae5', text: '#047857' },
  { id: 'purple', bg: '#8b5cf6', accent: '#ede9fe', text: '#6d28d9' },
  { id: 'rose', bg: '#f43f5e', accent: '#ffe4e6', text: '#be123c' },
  { id: 'slate', bg: '#475569', accent: '#f1f5f9', text: '#334155' },
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1));
  const [range, setRange] = useState({ start: null, end: null });
  const [noteDraft, setNoteDraft] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [heroImage, setHeroImage] = useState(defaultHero);
  const [activeTheme, setActiveTheme] = useState(themePalette[0]);

  const rangeText = useMemo(() => {
    if (!range.start) return "Select a start date";
    if (!range.end) return `${format(range.start, "MMM d")} → pick end date`;
    return `${format(range.start, "MMM d")} → ${format(range.end, "MMM d")}`;
  }, [range]);

  const handleSaveNote = () => {
    if (!noteDraft.trim()) return;
    setSavedNote(noteDraft.trim());
    setNoteDraft("");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 md:p-10 font-sans antialiased select-none text-slate-900">
      
      {/* 🟢 THE WALL CALENDAR BOX */}
      <div className="w-full max-w-[1100px] bg-white rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] overflow-hidden relative border border-slate-200">
        
        {/* PHYSICAL CUE: Coil Bound Effect */}
        <div className="absolute -top-4 left-0 right-0 flex justify-evenly px-16 z-50 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-3 h-10 bg-gradient-to-b from-slate-400 to-slate-200 rounded-full border border-slate-300 shadow-sm" />
          ))}
        </div>

        <div className="flex flex-col">
          {/* TOP SECTION: Split Image & Hero Header */}
          <div className="grid md:grid-cols-2 h-auto md:h-[400px] border-b border-slate-100">
            
            {/* LEFT: Fixed Hero Section (Photo Wall) */}
            <div className="relative border-r border-slate-100 bg-slate-50 overflow-hidden group">
              <CalendarHero 
                currentDate={currentDate}
                heroImage={heroImage}
                setHeroImage={setHeroImage}
              />
              {/* Material Detail: Spine shadow adds physical depth */}
              <div className="absolute top-0 right-0 bottom-0 w-12 bg-gradient-to-l from-black/10 to-transparent pointer-events-none z-20" />
            </div>

            {/* RIGHT: Dynamic Themed Header */}
            <div 
              style={{ backgroundColor: activeTheme.bg }}
              className="p-12 flex flex-col justify-between text-white relative overflow-hidden transition-colors duration-700 ease-in-out"
            >
               {/* Lighting Detail */}
               <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-[100px]" />
               
               <div className="relative z-10 flex items-center justify-between">
                  <button 
                    onClick={() => setCurrentDate(subMonths(currentDate, 1))} 
                    className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-2xl active:scale-90"
                  >‹</button>
                  
                  <div className="text-center min-w-[240px]">
                    <h1 className="text-7xl font-black tracking-tighter leading-none mb-2 drop-shadow-sm">
                      {format(currentDate, "MMMM")}
                    </h1>
                    <p className="text-sm font-bold tracking-[0.5em] uppercase opacity-60">
                      {format(currentDate, "yyyy")}
                    </p>
                  </div>

                  <button 
                    onClick={() => setCurrentDate(addMonths(currentDate, 1))} 
                    className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-2xl active:scale-90"
                  >›</button>
               </div>

               <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-4">Theme Palette</p>
                    <div className="flex gap-3">
                      {themePalette.map((theme) => (
                        <button 
                          key={theme.id} 
                          onClick={() => setActiveTheme(theme)}
                          style={{ backgroundColor: theme.bg }}
                          className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110 shadow-md ${activeTheme.id === theme.id ? 'border-white ring-4 ring-white/20' : 'border-white/10'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-5xl font-extralight opacity-30 select-none">
                    {format(startOfMonth(currentDate), 'dd')}
                  </p>
               </div>
            </div>
          </div>

          {/* BOTTOM SECTION: Interaction Area */}
          <div className="grid md:grid-cols-[1.3fr_0.7fr] divide-x divide-slate-100 bg-white">
            
            {/* 🟢 CENTERED CALENDAR SECTION */}
            <div className="p-10 md:p-14 flex flex-col items-center">
              <div className="w-full max-w-md flex flex-col items-center mb-10">
                   <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2">Calendar</h3>
                   <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-center">Select a range</h2>
                   
                   {/* Drag label centered under title */}
                   <div className="mt-4 px-5 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                     Drag to select dates
                   </div>
              </div>
              
              <div className="w-full max-w-md">
                <CalendarGrid
                    currentDate={currentDate}
                    range={range}
                    setRange={setRange}
                    isDragging={isDragging}
                    setIsDragging={setIsDragging}
                    accentColor={activeTheme.bg} 
                />
              </div>
            </div>

            {/* Notes Section remains as a sidebar */}
            <div className="p-10 md:p-14 bg-slate-50/40">
               <NotesPanel
                notes={noteDraft}
                setNotes={setNoteDraft}
                rangeText={rangeText}
                onSave={handleSaveNote}
                savedNote={savedNote}
                themeColor={activeTheme.bg}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;