import React from "react";

const Playground = () => {
  return (
    <section className="py-32 px-6 bg-black text-[#FFFDF5] relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <h2
          className="text-[10vw] font-clash font-bold leading-none mb-8 text-transparent stroke-white"
          style={{ WebkitTextStroke: "2px white" }}
        >
          BREAK
          <br />
          THE LOOP
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          <button className="bg-[#FFFDF5] text-black px-12 py-6 font-clash font-bold text-2xl brutal-border shadow-[8px_8px_0px_0px_#3357FF] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all">
            INITIATE
          </button>
          <button className="bg-transparent text-white px-12 py-6 font-clash font-bold text-2xl border-2 border-white hover:bg-white hover:text-black transition-colors">
            ABORT
          </button>
        </div>
      </div>
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>
    </section>
  );
};
export default Playground;
