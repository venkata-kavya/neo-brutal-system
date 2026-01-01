import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#FFFDF5] border-t-4 border-black pt-20 pb-28 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        <div>
          <h2 className="text-6xl font-clash font-bold">
            DORK
            <br />
            SENSE
          </h2>
          <p className="font-mono mt-4 text-sm">© 2025 BRUTAL SYSTEMS INC.</p>
        </div>
        <div className="grid grid-cols-2 gap-12 font-mono text-sm">
          <div className="flex flex-col gap-2">
            <span className="font-bold bg-black text-white inline-block px-1 mb-2">
              SOCIALS
            </span>
            <a
              href="#"
              className="hover:bg-[#FF3333] hover:text-white transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href="#"
              className="hover:bg-[#33FF57] hover:text-black transition-colors"
            >
              TWITTER
            </a>
            <a
              href="#"
              className="hover:bg-[#3357FF] hover:text-white transition-colors"
            >
              GITHUB
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-bold bg-black text-white inline-block px-1 mb-2">
              LEGAL
            </span>
            <a href="#" className="hover:underline">
              TERMS
            </a>
            <a href="#" className="hover:underline">
              PRIVACY
            </a>
          </div>
        </div>
      </div>
      <div className="mt-20 border-t-2 border-black pt-4 flex justify-between font-mono text-xs uppercase">
        <span>Location: HYD, INDIA</span>
        <span>System Status: 99.9%</span>
      </div>
    </footer>
  );
};
export default Footer;
