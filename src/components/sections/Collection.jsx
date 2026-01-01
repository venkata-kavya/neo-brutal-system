import React from "react";

const Collection = () => {
  const items = [
    {
      title: "LIQUID_MTL",
      color: "#3357FF",
      desc: "Chrome distortion shaders.",
    },
    { title: "HARD_EDGE", color: "#FF3333", desc: "0px border radius policy." },
    { title: "RAW_HTML", color: "#33FF57", desc: "Default user agent styles." },
    { title: "SYS_ERR", color: "#FFFF33", desc: "Intentional glitches." },
    { title: "MONO_SP", color: "#FF00FF", desc: "Fixed width typography." },
    { title: "HIGH_CONT", color: "#000000", desc: "Maximum accessibility." },
  ];

  return (
    <section className="py-32 px-6 bg-grid bg-[#FFFDF5]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 border-b-4 border-black pb-4">
          <h2 className="text-7xl font-clash font-bold">
            THE
            <br />
            COLLECTION
          </h2>
          <span className="font-mono text-xl bg-black text-white px-2">
            SEC_04
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="brutal-card brutal-card-hover group relative h-96 bg-white brutal-border brutal-shadow hover:bg-black hover:text-[#FFFDF5] ease-linear duration-100"
            >
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 glitch-pattern pointer-events-none transition-opacity duration-100"></div>
              <div className="p-4 border-b-2 border-black flex justify-between items-center bg-gray-50 group-hover:bg-[#222] group-hover:border-[#FFFDF5] relative z-10 transition-colors">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-black group-hover:bg-[#FFFF33]"></div>
                <span className="font-mono text-xs font-bold">
                  ITEM_{i + 1}
                </span>
              </div>
              <div className="p-5 flex flex-col h-[calc(100%-53px)] relative overflow-hidden z-10">
                <div
                  className={`absolute top-0 right-0 w-24 h-24 rounded-full translate-x-1/2 -translate-y-1/2 blur-xl opacity-50 bg-[${item.color}] transition-all duration-300 group-hover:scale-[10] group-hover:opacity-100 mix-blend-exclusion`}
                ></div>
                <div className="relative z-20">
                  <h3 className="text-4xl font-clash font-bold uppercase leading-none group-hover:text-white transition-all">
                    {item.title}
                  </h3>
                  <p
                    className={`font-mono text-sm mt-4 border-l-2 border-black pl-4 group-hover:border-white group-hover:text-gray-300 ${
                      item.title === "HIGH_CONT"
                        ? "text-gray-500"
                        : "text-black"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
                <button
                  className={`mt-auto w-full py-3 font-bold border-2 border-black bg-[${item.color}] group-hover:bg-white group-hover:text-black group-hover:border-transparent transition-colors relative z-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-y-1 group-hover:translate-x-1`}
                >
                  VIEW_SOURCE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Collection;
