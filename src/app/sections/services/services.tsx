"use client";
import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Upload Your Image",
    description:
      "Drop any photo, artwork, or graphic into our live preview tool. See it appear instantly on the glowing LED screen inside your display case.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="1.5">
        <polyline points="16 16 12 12 8 16"/>
        <line x1="12" y1="12" x2="12" y2="21"/>
        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Customize & Preview",
    description:
      "Fine-tune the brightness, crop, and glow effect. What you see is exactly what gets built — no surprises.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "We Build & Ship",
    description:
      "Our team hand-assembles your case with a real embedded LED screen and ships it worldwide, fully packaged and ready to display.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="1.5">
        <path d="M5 12h14M12 5l7 7-7 7"/>
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 5v3h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
];

const HowItWorks = () => {
  useGSAP(() => {
    gsap.from("#howitworks-title", {
      scale: 1.3,
      scrollTrigger: {
        trigger: "#howitworks-title",
        scrub: true,
      },
    });
  }, {});

  return (
    <section
      id="how-it-works"
      className="bg-[#0D0D0D] w-full py-[160px] max-lg:py-[80px] max-sm:py-[80px] flex justify-center items-center border-t border-[#1a1a1a]"
    >
      <div className="w-[90%] max-w-[1200px] flex flex-col gap-[80px] max-sm:gap-[48px] items-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-montserrat text-[#00CFFF] text-[12px] font-bold tracking-[0.2em] uppercase">
            Simple Process
          </span>
          <h2
            id="howitworks-title"
            className="font-montserrat font-black text-white text-[clamp(36px,5vw,64px)] leading-[1.0] tracking-tight"
          >
            How It Works
          </h2>
          <p className="font-montserrat text-[#666] text-[18px] max-w-[500px] leading-[1.6]">
            From your image to a glowing display case on your shelf — in three steps.
          </p>
        </div>

        <div className="grid grid-cols-3 max-lg:grid-cols-1 gap-6 w-full">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="relative bg-[#111] border border-[#1f1f1f] rounded-[24px] p-8 flex flex-col gap-6 hover:border-[#00CFFF]/30 transition-colors duration-300"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10">
                  <svg width="32" height="2" viewBox="0 0 32 2">
                    <line x1="0" y1="1" x2="32" y2="1" stroke="#1f1f1f" strokeWidth="1.5" strokeDasharray="4 4"/>
                  </svg>
                </div>
              )}

              {/* Step number */}
              <span
                className="font-montserrat font-black text-[#1f1f1f] text-[72px] leading-none absolute top-4 right-6 select-none pointer-events-none"
              >
                {step.num}
              </span>

              {/* Icon */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: "rgba(0,207,255,0.08)",
                  border: "1px solid rgba(0,207,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {step.icon}
              </div>

              <h3 className="font-montserrat font-bold text-white text-[22px] leading-tight">
                {step.title}
              </h3>
              <p className="font-montserrat text-[#666] text-[15px] leading-[1.6]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <button className="bg-[#00CFFF] text-[#0D0D0D] font-montserrat font-bold text-[16px] px-10 py-4 rounded-full hover:bg-white transition-colors duration-200 cursor-pointer">
          Start Designing
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
