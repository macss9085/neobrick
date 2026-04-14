"use client";
import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const specs = [
  { label: "Screen Size", value: "2.4\"", unit: "IPS LCD" },
  { label: "Resolution", value: "240×320", unit: "px" },
  { label: "Brightness", value: "400", unit: "nits" },
  { label: "Power", value: "Micro-USB", unit: "5V / 0.5A" },
  { label: "Case Material", value: "Matte Acrylic", unit: "+ ABS frame" },
  { label: "Dimensions", value: "80 × 120 mm", unit: "× 30 mm depth" },
];

const SpecCard = ({ label, value, unit }: { label: string; value: string; unit: string }) => (
  <div className="bg-[#111] border border-[#1a1a1a] rounded-[16px] p-6 flex flex-col gap-2 hover:border-[#00CFFF]/30 transition-colors duration-300">
    <span className="font-montserrat text-[#555] text-[11px] font-semibold tracking-[0.15em] uppercase">{label}</span>
    <span className="font-montserrat font-black text-white text-[28px] leading-none">{value}</span>
    <span className="font-montserrat text-[#444] text-[12px]">{unit}</span>
  </div>
);

const Specs = () => {
  useGSAP(() => {
    gsap.from("#specs-title", {
      scale: 1.3,
      scrollTrigger: {
        trigger: "#specs-title",
        scrub: true,
      },
    });
  });

  return (
    <section className="w-full py-[160px] max-lg:py-[80px] bg-[#0D0D0D] flex justify-center items-center border-t border-[#1a1a1a]">
      <div className="w-[90%] max-w-[1200px] flex flex-col gap-[80px] items-center">

        <div className="flex flex-col lg:flex-row gap-16 w-full items-center">
          {/* Left: copy */}
          <div className="flex-1 flex flex-col gap-6 max-lg:items-center max-lg:text-center">
            <span className="font-montserrat text-[#00CFFF] text-[12px] font-bold tracking-[0.2em] uppercase">
              Built Different
            </span>
            <h2
              id="specs-title"
              className="font-montserrat font-black text-white text-[clamp(32px,4vw,56px)] leading-[1.05] tracking-tight"
            >
              Engineered for{" "}
              <span style={{ WebkitTextStroke: "2px #00CFFF", color: "transparent" }}>
                Display
              </span>
            </h2>
            <p className="font-montserrat text-[#666] text-[17px] leading-[1.7] max-w-[420px]">
              Every NeoBrick case is assembled by hand in our workshop. We use
              quality components you can actually see and feel — not a toy, but
              a display piece built to last on your shelf for years.
            </p>
            <div className="flex flex-col gap-4">
              {[
                "Hand-soldered LED controller board",
                "Precision-cut acrylic panel — no flex or rattle",
                "Image permanently stored onboard — no app required",
                "Includes wall-mount bracket and USB cable",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00CFFF]/10 border border-[#00CFFF]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <span className="font-montserrat text-[#888] text-[14px] leading-[1.5]">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: specs grid */}
          <div className="flex-1 grid grid-cols-2 max-sm:grid-cols-1 gap-4 w-full">
            {specs.map((s) => (
              <SpecCard key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* Price CTA */}
        <div className="w-full bg-[#111] border border-[#1f1f1f] rounded-[24px] p-10 max-sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-montserrat text-[#555] text-[13px] font-semibold tracking-widest uppercase mb-2">Starting at</p>
            <div className="flex items-end gap-2">
              <span className="font-montserrat font-black text-white text-[56px] leading-none">$49</span>
              <span className="font-montserrat text-[#555] text-[18px] mb-2">USD</span>
            </div>
            <p className="font-montserrat text-[#555] text-[14px] mt-1">Free shipping on orders over $80</p>
          </div>
          <div className="flex flex-col gap-3 items-center lg:items-end">
            <button className="bg-[#00CFFF] text-[#0D0D0D] font-montserrat font-bold text-[18px] px-12 py-4 rounded-full hover:bg-white transition-colors duration-200 cursor-pointer">
              Order Now
            </button>
            <p className="font-montserrat text-[#444] text-[12px]">Ships in 5–10 business days</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specs;
