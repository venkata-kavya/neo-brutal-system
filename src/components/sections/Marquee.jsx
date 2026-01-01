import React from "react";

const Marquee = () => {
  return (
    <section className="py-10 bg-[#FF3333] brutal-border-thick border-x-0 overflow-hidden text-white rotate-1 scale-105 z-20 mb-32">
      <div className="marquee-inner flex whitespace-nowrap gap-10">
        {Array(10)
          .fill("NEO-BRUTALISM // PURE RAW DATA // ")
          .map((t, i) => (
            <span key={i} className="text-6xl font-clash font-bold">
              {t}
            </span>
          ))}
      </div>
    </section>
  );
};
export default Marquee;
