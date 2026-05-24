import React from 'react';

const Hero = () => {
  return (
    <div className="relative w-full bg-black">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Large Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <h2 className="text-[25vw] font-black text-white/5 leading-none tracking-tighter select-none whitespace-nowrap">
            RUGGED WATCH
          </h2>
        </div>

        {/* Foreground Hero Content */}
        <div className="relative flex flex-col items-center z-10">
          <p className="text-white/60 text-[10px] tracking-[0.5em] mb-6 uppercase font-medium">
            Designed for the extreme
          </p>
          <h1 className="text-white text-9xl font-black leading-none tracking-tight mb-4">
            DORIER
          </h1>
          <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase">
            The Rugged Watch
          </p>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 to-white/50" />
          <span className="text-white/30 text-[9px] tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* Feature Section 1 */}
      <section className="relative h-screen w-full flex items-center justify-between px-24">
        <div className="max-w-sm">
          <h3 className="text-white text-3xl font-bold mb-4 tracking-tight">TITANIUM CASE</h3>
          <p className="text-white/50 text-sm leading-relaxed tracking-wide">
            A perfectly balanced weight and extreme durability. Grade 5 titanium provides the ultimate protection for your most daring adventures.
          </p>
        </div>
        <div className="max-w-sm text-right">
          <h3 className="text-white text-3xl font-bold mb-4 tracking-tight">200M WATERPROOF</h3>
          <p className="text-white/50 text-sm leading-relaxed tracking-wide">
            Whether you're diving in the deep sea or caught in a storm, Dorier stays sealed and functional under any pressure.
          </p>
        </div>
      </section>

      {/* Feature Section 2 */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center bg-zinc-950/30">
         <div className="max-w-2xl text-center px-10">
            <span className="text-orange-500 text-[10px] tracking-[0.4em] uppercase font-bold mb-8 block">New Release</span>
            <h3 className="text-white text-6xl font-black mb-8 tracking-tighter">BUILT FOR EXTREMES</h3>
            <p className="text-white/60 text-lg leading-relaxed font-light">
              Engineered with aerospace-grade materials, the Dorier Rugged is designed to withstand the harshest environments on Earth. From deep-sea diving to mountain peaks.
            </p>
            <button className="mt-12 px-10 py-4 border border-white/20 text-white text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all duration-500">
              Explore Collection
            </button>
         </div>
      </section>

      {/* Footer-like Section */}
      <section className="h-[50vh] w-full flex items-center justify-center border-t border-white/5">
        <h2 className="text-white/10 text-[15vw] font-black tracking-tighter">DORIER</h2>
      </section>
    </div>
  );
};

export default Hero;
