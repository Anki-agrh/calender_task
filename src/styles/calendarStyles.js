// src/styles/calendarStyles.js
export const styles = {
  // 🟢 NEW: PHYSICAL CUE. Coils are added to the top boundary.
  // Add this <div className={styles.coilBoundWrapper}>...</div> 
  // as the first child of your main outer container in Calendar.jsx.
  coilBoundWrapper: "absolute -top-3 left-0 right-0 flex justify-evenly px-12 z-50 pointer-events-none",
  coil: "w-3 h-8 bg-gradient-to-b from-slate-400 to-slate-200 rounded-full border border-slate-400 shadow-sm",

  // 1. Main Page Container. Must be crisp white for "Paper" effect.
  // We use aspect-ratio to ensure the "editorial" 50/50 balance of image vs. grid.
  container: "w-full max-w-6xl aspect-[4/3] bg-white rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row border border-slate-100 shadow-[0_50px_100px_rgba(0,0,0,0.15)] mx-auto my-10 relative",
  
  // 2. Left side: High-fidelity image area. It anchors the wall calendar.
  heroWrapper: "relative w-full md:w-[42%] h-full bg-slate-100 flex items-center justify-center border-r border-slate-100 overflow-hidden",
  
  // 3. Editorial Typography (wcag compliant). Heavy black and bold slate.
  monthHeavy: "text-6xl font-black text-slate-950 uppercase tracking-tighter leading-none mb-2",
  yearBold: "text-xs tracking-[0.3em] text-slate-400 uppercase font-bold",
  dayCount: "text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full",

  // 4. The Grid Cell: Distinct square logic with clear boundaries.
  // aspect-square is crucial for the tactile block feel.
  dayCell: "aspect-square h-10 w-10 flex items-center justify-center rounded-2xl text-[13px] font-bold transition-all duration-300 z-10 relative",
  dayHeader: "text-[11px] font-bold text-slate-400 text-center uppercase tracking-widest",
  
  // 5. Notes: Lined paper texture for memos.
  // linear-gradient creates the effect of a note pad page.
  noteBox: "w-full h-44 bg-transparent p-4 text-slate-600 text-sm leading-8 outline-none resize-none placeholder-slate-300 italic font-medium",
  notesLinedPaperEffect: {
    backgroundImage: 'linear-gradient(transparent 31px, #f1f5f9 32px)',
    backgroundSize: '100% 32px',
  },
  noteLabel: "text-[11px] font-bold text-slate-300 uppercase tracking-widest mb-3",
  saveBtn: "mt-4 px-6 py-2 bg-white border border-slate-200 text-sm font-bold text-slate-600 rounded-xl hover:bg-slate-50 transition shadow-sm"
};