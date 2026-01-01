import React from "react";

const Hero = () => {
  return (
    <section className="hero-section min-h-screen flex flex-col justify-center items-center px-4 relative pt-20 overflow-hidden">
      <div className="parallax-fast absolute top-[20%] left-[10%] w-32 h-32 border-4 border-black bg-[#FF3333] z-10 opacity-90 rotate-12 brutal-shadow"></div>
      <div className="parallax-slow absolute bottom-[20%] right-[15%] w-40 h-40 rounded-full border-4 border-black bg-[#33FF57] z-10 opacity-90 brutal-shadow"></div>

      {/* Triangle */}
      <div className="parallax-fast absolute top-[12%] right-[22%] w-0 h-0 border-l-[50px] border-l-transparent border-b-[100px] border-b-black border-r-[50px] border-r-transparent z-10"></div>
      <div className="parallax-slow absolute bottom-[10%] left-[20%] w-24 h-24 bg-white border-4 border-black brutal-shadow z-10 -rotate-6"></div>

      <div className="relative z-20 text-center mix-blend-darken">
        <div className="inline-block bg-black text-white px-4 py-1 font-mono text-xs mb-4 rotate-3">
          WARNING: VISUAL OVERLOAD
        </div>
        <h1 className="hero-title text-[14vw] leading-[0.8] font-black font-clash uppercase tracking-tighter overflow-hidden">
          DORK
          <br />
          SENSE
        </h1>
        <div className="mt-8 flex justify-center gap-4">
          <div className="bg-white px-8 py-4 brutal-border brutal-shadow font-mono text-sm max-w-xs text-left">
            <span className="block font-bold mb-2">STATUS: ONLINE</span>
            <p>
              Exploring the raw, unfiltered aesthetic of the modern web. No
              smoothing. No mercy.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs animate-pulse">
        ( SCROLL_DOWN )
      </div>
    </section>
  );
};
export default Hero;
