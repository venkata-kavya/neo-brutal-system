import React, { forwardRef } from "react";

const Manifesto = forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      className="h-screen w-full overflow-hidden bg-black text-[#FFFDF5] flex flex-nowrap z-30 border-y-4 border-black"
    >
      {/* PANEL 1: Title */}
      <div className="manifesto-panel w-screen h-full flex-shrink-0 flex items-center justify-center p-20 border-r-4 border-white">
        <h2 className="text-[12vw] font-clash font-bold leading-none">
          THE
          <br />
          MANIFESTO
        </h2>
      </div>

      {/* PANEL 2: BENTO */}
      <div className="manifesto-panel w-screen h-full flex-shrink-0 flex items-center justify-center bg-[#3357FF] p-4 md:p-20 border-r-4 border-black relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 w-full max-w-7xl h-full md:h-[80vh]">
          {/* Box 1 */}
          <div className="md:col-span-2 md:row-span-2 bg-white border-4 border-black p-6 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all">
            <span className="font-mono font-bold text-xs bg-black text-white px-2 py-1 w-fit">
              RULE_01
            </span>
            <h3 className="text-5xl text-black md:text-7xl font-clash font-bold leading-[0.85] mt-4">
              REJECT
              <br />
              SMOOTH
              <br />
              NESS.
            </h3>
            <p className="font-mono text-black text-sm mt-4 border-t-2 border-black pt-2">
              // THE WEB IS NOT PAPER. IT IS A GLOWING SCREEN OF RAW DATA.
            </p>
          </div>
          {/* Box 2 */}
          <div className="md:col-span-2 md:row-span-1 bg-[#FFFF33] border-4 border-black p-4 flex items-center justify-between relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col justify-between h-full z-10">
              <span className="font-mono font-bold text-xs bg-black text-white px-2 py-1 w-fit">
                RULE_02
              </span>
              <p className="font-mono text-black text-sm font-bold mt-4 max-w-[60%] leading-tight">
                // THE CIRCLE: No corners to hide behind. Total exposure.
              </p>
            </div>
            <div className="relative flex items-center justify-center mr-4">
              <div className="w-24 h-24 bg-black rounded-full animate-spin-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center font-mono font-bold mix-blend-difference text-white text-center leading-tight">
                PURE
                <br />
                GEOM
              </div>
            </div>
          </div>
          {/* Box 3 */}
          <div className="md:col-span-1 md:row-span-2 bg-[#FF3333] border-4 border-black p-4 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="font-mono font-bold text-xs bg-black text-white px-2 py-1 w-fit">
              THE_IDEA
            </div>
            <div className="font-mono font-bold text-lg md:text-xl text-white leading-tight mt-4">
              <h2 className="font-extrabold">HONESTY &gt; VANITY.</h2>
              <br />
              <br />
              WE STRIP AWAY DECORATION.
            </div>
            <div className="w-full h-2 bg-black mt-2"></div>
          </div>
          {/* Box 4 */}
          <div className="md:col-span-1 md:row-span-2 bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
            <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-black"></div>
            <div className="font-mono text-sm text-black font-bold">
              <h2 className="text-2xl">THE METHOD:</h2>
              <ul className="list-disc pl-4 mt-2">
                <li>GRID</li>
                <li>TYPE</li>
                <li>COLOR</li>
                <li>NO FLUFF</li>
              </ul>
            </div>
          </div>
          {/* Box 5 */}
          <div className="md:col-span-4 md:row-span-1 bg-black border-4 border-black p-6 flex flex-col md:flex-row items-start md:items-center justify-between text-[#FFFDF5] shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] gap-4">
            <div>
              <h4 className="font-mono text-xl md:text-3xl mb-2">
                <span className="opacity-50">&lt;</span> RAW_INPUT_ONLY{" "}
                <span className="opacity-50">/&gt;</span>
              </h4>
              <p className="font-mono text-sm text-gray-300">
                // System resources are precious. Don't waste them on gradients.
              </p>
            </div>
            <div className="flex gap-2 self-end md:self-center">
              <div className="w-4 h-4 bg-[#FF3333] rounded-full"></div>
              <div className="w-4 h-4 bg-[#33FF57] rounded-full"></div>
              <div className="w-4 h-4 bg-[#3357FF] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL 3 */}
      <div className="manifesto-panel w-screen h-full flex-shrink-0 flex flex-col items-center justify-center bg-[#FFFDF5] text-black p-20 border-r-4 border-black">
        <div className="w-64 h-64 bg-[#FF3333] rounded-full border-4 border-black mb-8 animate-bounce"></div>
        <h3 className="text-8xl font-clash font-bold uppercase">
          Raw Data Only.
        </h3>
      </div>
    </section>
  );
});

export default Manifesto;
