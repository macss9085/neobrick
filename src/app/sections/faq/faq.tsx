'use client'
import React, { useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const faqData = [
  {
    question: "What kind of images can I upload?",
    answer:
      "You can upload any JPG, PNG, or GIF. High-contrast artwork, photos, and illustrations all look great on the LED screen. We recommend a square or portrait crop for the best fit inside the display window.",
  },
  {
    question: "What exactly is the LED screen?",
    answer:
      "Each case contains a real embedded e-ink or LCD screen (depending on the edition) wired to a small power module. The screen is permanently pre-loaded with your image before shipping — it just needs to be plugged in to glow.",
  },
  {
    question: "How long does production and shipping take?",
    answer:
      "Cases are hand-assembled, so allow 5–10 business days for production. Shipping is 3–7 days domestically, and 7–14 days internationally. You'll receive a tracking number as soon as your order ships.",
  },
  {
    question: "Can I order multiple different images?",
    answer:
      "Absolutely. Each case is ordered individually with its own image. Buying three or more units unlocks a bundle discount automatically at checkout.",
  },
  {
    question: "What do the display cases look like?",
    answer:
      "The case is a matte-black acrylic shell with a clear front panel. The LEGO® minifigure slot and LED screen window are precision cut. It's designed to sit flush on a shelf or mount on a wall with the included bracket.",
  },
  {
    question: "Is the screen always on?",
    answer:
      "The screen turns on whenever power is supplied via the micro-USB port on the back. It draws very little power — a USB wall adapter or power bank works fine. There's no on/off button; just plug or unplug.",
  },
];

const FAQItem = ({ item, index }: { item: typeof faqData[0]; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b border-[#1a1a1a] last:border-b-0"
      style={{ borderColor: open ? "#00CFFF22" : "" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-start py-6 gap-6 text-left cursor-pointer"
      >
        <div className="flex items-start gap-5">
          <span className="font-montserrat font-bold text-[#333] text-[14px] pt-1 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-montserrat font-bold text-white text-[20px] max-sm:text-[17px] leading-[1.3]">
            {item.question}
          </span>
        </div>
        <div
          className="shrink-0 w-7 h-7 rounded-full border border-[#333] flex items-center justify-center transition-colors duration-200 mt-0.5"
          style={{ borderColor: open ? "#00CFFF" : "", background: open ? "#00CFFF18" : "" }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke={open ? "#00CFFF" : "#666"}
            strokeWidth="2.5"
            style={{ transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s ease" }}
          >
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </div>
      </button>
      {open && (
        <div className="pb-6 pl-11 max-sm:pl-0">
          <p className="font-montserrat text-[#888] text-[16px] max-sm:text-[14px] leading-[1.7]">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  useGSAP(() => {
    gsap.from("#faq-title", {
      scale: 1.3,
      scrollTrigger: {
        trigger: "#faq-title",
        scrub: true,
      },
    });
  });

  return (
    <section
      id="faq"
      className="w-full py-[160px] max-lg:py-[80px] bg-[#0D0D0D] flex justify-center items-center border-t border-[#1a1a1a]"
    >
      <div className="w-[90%] max-w-[900px] flex flex-col gap-[64px] items-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-montserrat text-[#00CFFF] text-[12px] font-bold tracking-[0.2em] uppercase">
            Got Questions?
          </span>
          <h2
            id="faq-title"
            className="font-montserrat font-black text-white text-[clamp(36px,5vw,64px)] leading-none tracking-tight"
          >
            FAQ
          </h2>
        </div>

        <div className="w-full bg-[#111] border border-[#1a1a1a] rounded-[24px] px-10 max-sm:px-6 py-2">
          {faqData.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        <div className="text-center">
          <p className="font-montserrat text-[#555] text-[15px] mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:hello@neobrick.io"
            className="font-montserrat font-bold text-[#00CFFF] text-[15px] hover:underline"
          >
            hello@neobrick.io
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
