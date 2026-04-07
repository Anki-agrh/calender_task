import React from "react";

const NotesPanel = ({ notes, setNotes, rangeText, onSave, savedNote, themeColor }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="flex flex-col">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">
          Notes Area
        </h3>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight mb-2">
          Save your notes
        </h2>
        
        {/* Date Range Indicator */}
        <div 
          style={{ backgroundColor: `${themeColor}10`, borderColor: `${themeColor}30`, color: themeColor }}
          className="border p-2 px-4 rounded-full text-[11px] font-bold mb-6 flex items-center gap-2 transition-colors duration-500"
        >
          <span className="opacity-50">→</span>
          {rangeText}
        </div>

        {/* The Textarea */}
        <textarea 
          className="w-full h-48 bg-white border border-slate-200 rounded-2xl p-5 text-sm text-slate-600 outline-none focus:ring-4 focus:ring-slate-100 resize-none shadow-sm placeholder-slate-300 italic transition-all"
          placeholder="Jot down plans, reminders, or ideas..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          spellCheck="false"
        />
        
        <button 
          onClick={onSave}
          className="mt-4 w-full py-3 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
        >
          Save note
        </button>
      </div>

      {/* Saved Notes Preview */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-3">
          Latest Saved
        </h4>
        <div className="min-h-[60px]">
          {savedNote ? (
            <p className="text-xs text-slate-500 leading-relaxed font-medium bg-white p-3 rounded-lg border border-slate-50">
              "{savedNote}"
            </p>
          ) : (
            <p className="text-xs text-slate-300 italic">No saved notes yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesPanel;