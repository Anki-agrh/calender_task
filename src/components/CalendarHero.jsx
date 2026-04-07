import React, { useRef } from "react";
import { format } from "date-fns";
import defaultHero from "../assets/car.jpg";

const CalendarHero = ({ currentDate, heroImage, setHeroImage }) => {
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setHeroImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden group bg-slate-100">
      {/* Background Image */}
      <img 
        src={heroImage || defaultHero} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
        alt="Calendar Hero" 
      />

      {/* Depth Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />
      
      {/* change Photo*/}
      <button 
        onClick={() => fileInputRef.current.click()}
        className="absolute top-6 right-8 p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-all z-30 hover:bg-white/40 active:scale-95 shadow-xl"
        title="Change Cover Photo"
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      </button>
      <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />

      {/*Content Overlay */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center p-12 text-center text-white">
        
        {!heroImage ? (
          <div className="animate-in fade-in zoom-in duration-700">
            <div className="w-20 h-20 mb-6 mx-auto rounded-[2.5rem] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl">
              <svg className="w-10 h-10 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-80 mb-2">Photo Wall • {format(currentDate, "yyyy")}</p>
            <h2 className="text-4xl font-black uppercase tracking-tighter drop-shadow-lg">Wall Style</h2>
          </div>
        ) : (
          <div className="absolute bottom-10 left-10 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/60">Currently Viewing</p>
            <p className="text-sm font-bold text-white uppercase tracking-tight">{format(currentDate, "MMMM yyyy")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarHero;