import React, { useState } from "react";

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  const faqs = [
    {
      q: "WHY IS IT SO UGLY?",
      a: "It's not ugly. It's honest. We stripped away the marketing fluff to reveal the structure.",
    },
    { q: "IS THIS RESPONSIVE?", a: "It breaks gracefully. Just like reality." },
    { q: "CAN I COPY THIS?", a: "The code works. The soul cannot be cloned." },
    {
      q: "WHAT STACK IS THIS?",
      a: "React, Three.js, GSAP, and a lot of caffeine.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-[#FFFF33] border-t-4 border-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-6xl font-clash font-bold text-black mb-10 text-center">
          F.A.Q.
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white brutal-border brutal-shadow hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full text-left p-6 font-mono font-bold flex justify-between items-center text-xl focus:outline-none"
              >
                <span>{`0${i + 1}. ${faq.q}`}</span>
                <span className="text-2xl">{openFaq === i ? "-" : "+"}</span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 border-t-2 border-black ${
                  openFaq === i
                    ? "max-h-40 p-6 text-white bg-[#3357FF]"
                    : "max-h-0"
                }`}
              >
                <p className="font-sans font-medium text-lg">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQ;
