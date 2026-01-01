import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Function to handle smooth scrolling
  const scrollToSection = (id) => {
    setIsOpen(false); // Close mobile menu if open
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "INDEX", id: "hero", color: "bg-[#FF00FF] text-white" },
    { name: "MANIFESTO", id: "manifesto", color: "bg-[#33FF57] text-black" },
    { name: "COLLECTION", id: "collection", color: "bg-[#3357FF] text-white" },
    { name: "LOGS", id: "faq", color: "bg-[#FFFF33] text-black" },
  ];

  return (
    <>
      {/* --- DESKTOP & MOBILE BAR --- */}
      <nav className="fixed top-0 left-0 w-full p-4 md:p-6 z-[100] flex justify-between items-start pointer-events-none">
        {/* LOGO (Top Left) */}
        <div
          onClick={() => scrollToSection("hero")}
          className="pointer-events-auto bg-[#FFFF33] border-4 border-black p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer"
        >
          <span className="font-clash font-black text-xl md:text-3xl tracking-tighter text-black">
            DORKSENSE_V2
          </span>
        </div>

        {/* DESKTOP MENU (Hidden on Mobile) */}
        <div className="hidden md:flex gap-4 pointer-events-auto">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className={`${link.color} border-2 border-black px-6 py-3 font-mono font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* MOBILE BURGER (Visible on Mobile) */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden pointer-events-auto bg-black text-white border-2 border-white p-2 shadow-[4px_4px_0px_0px_#FF3333] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          <Menu size={32} />
        </button>
      </nav>

      {/* --- MOBILE OVERLAY MENU --- */}
      <div
        className={`fixed inset-0 bg-[#FFFDF5] z-[110] flex flex-col justify-center items-center gap-6 transition-transform duration-300 ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 bg-red-500 border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <X size={32} color="white" />
        </button>

        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => scrollToSection(link.id)}
            className={`${link.color} w-3/4 text-center border-4 border-black px-6 py-4 font-clash font-black text-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-2 active:translate-y-2 transition-all`}
          >
            {link.name}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;
