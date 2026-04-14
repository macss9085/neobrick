"use client";
import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

type GalleryItem = {
  id: number;
  title: string;
  theme: string;
  screenColor: string;
  caseColor: string;
  accentColor: string;
  description: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Space Explorer",
    theme: "Sci-Fi",
    screenColor: "linear-gradient(135deg, #0066ff 0%, #00cfff 100%)",
    caseColor: "#0a0a1a",
    accentColor: "#00cfff",
    description: "Galaxy backdrop with floating astronaut",
  },
  {
    id: 2,
    title: "Retro Arcade",
    theme: "Gaming",
    screenColor: "linear-gradient(135deg, #ff0080 0%, #ff6600 100%)",
    caseColor: "#1a0a0a",
    accentColor: "#ff0080",
    description: "Pixel art game scene in full 8-bit glory",
  },
  {
    id: 3,
    title: "Night City",
    theme: "Cyberpunk",
    screenColor: "linear-gradient(135deg, #7b00ff 0%, #ff0080 100%)",
    caseColor: "#0d0d0d",
    accentColor: "#7b00ff",
    description: "Neon-lit skyline with rain reflections",
  },
  {
    id: 4,
    title: "Botanist",
    theme: "Nature",
    screenColor: "linear-gradient(135deg, #00c853 0%, #b2ff59 100%)",
    caseColor: "#0a140a",
    accentColor: "#00c853",
    description: "Lush tropical rainforest canopy scene",
  },
  {
    id: 5,
    title: "Ocean Deep",
    theme: "Marine",
    screenColor: "linear-gradient(135deg, #006064 0%, #00bcd4 100%)",
    caseColor: "#020d10",
    accentColor: "#00bcd4",
    description: "Bioluminescent deep sea creatures",
  },
  {
    id: 6,
    title: "Family Portrait",
    theme: "Custom",
    screenColor: "linear-gradient(135deg, #ff8f00 0%, #ffca28 100%)",
    caseColor: "#14100a",
    accentColor: "#ffca28",
    description: "Your own photo — anything goes",
  },
];

const CaseCard = ({ item }: { item: GalleryItem }) => (
  <div
    className="rounded-[24px] p-6 flex flex-col gap-5 cursor-pointer group hover:scale-[1.02] transition-transform duration-300"
    style={{ backgroundColor: item.caseColor, border: `1px solid ${item.accentColor}22` }}
  >
    {/* Mini display case preview */}
    <div
      className="rounded-[16px] overflow-hidden relative"
      style={{
        height: 180,
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${item.accentColor}33`,
        boxShadow: `0 0 30px ${item.accentColor}18`,
      }}
    >
      {/* Screen area */}
      <div
        style={{
          position: "absolute",
          right: 16,
          top: 16,
          bottom: 16,
          width: "55%",
          borderRadius: 10,
          background: item.screenColor,
          boxShadow: `0 0 20px ${item.accentColor}44, 0 0 40px ${item.accentColor}22`,
          border: `1px solid ${item.accentColor}55`,
        }}
      >
        {/* Scan lines overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
            borderRadius: "inherit",
          }}
        />
        {/* Corner brackets */}
        {["tl","tr","bl","br"].map((c) => (
          <div
            key={c}
            style={{
              position: "absolute",
              width: 8,
              height: 8,
              top: c.startsWith("t") ? 4 : "auto",
              bottom: c.startsWith("b") ? 4 : "auto",
              left: c.endsWith("l") ? 4 : "auto",
              right: c.endsWith("r") ? 4 : "auto",
              borderTop: c.startsWith("t") ? `1.5px solid rgba(255,255,255,0.5)` : "none",
              borderBottom: c.startsWith("b") ? `1.5px solid rgba(255,255,255,0.5)` : "none",
              borderLeft: c.endsWith("l") ? `1.5px solid rgba(255,255,255,0.5)` : "none",
              borderRight: c.endsWith("r") ? `1.5px solid rgba(255,255,255,0.5)` : "none",
            }}
          />
        ))}
      </div>

      {/* Minifigure silhouette */}
      <div
        style={{
          position: "absolute",
          left: 16,
          top: 16,
          bottom: 16,
          width: "32%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 10,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <svg width="28" height="60" viewBox="0 0 36 80" fill="none" style={{ opacity: 0.2 }}>
          <ellipse cx="18" cy="9" rx="8" ry="9" fill="white"/>
          <rect x="8" y="20" width="20" height="22" rx="4" fill="white"/>
          <rect x="2" y="21" width="6" height="16" rx="3" fill="white"/>
          <rect x="28" y="21" width="6" height="16" rx="3" fill="white"/>
          <rect x="10" y="44" width="7" height="22" rx="3" fill="white"/>
          <rect x="19" y="44" width="7" height="22" rx="3" fill="white"/>
        </svg>
      </div>

      {/* Studs row */}
      <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
        {[0,1,2,3].map((i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}/>
        ))}
      </div>
    </div>

    <div>
      <div className="flex justify-between items-start">
        <h3 className="font-montserrat font-bold text-white text-[20px] leading-tight">{item.title}</h3>
        <span
          className="font-montserrat text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
          style={{ color: item.accentColor, background: `${item.accentColor}18`, border: `1px solid ${item.accentColor}33` }}
        >
          {item.theme}
        </span>
      </div>
      <p className="font-montserrat text-[#555] text-[13px] mt-2 leading-snug">{item.description}</p>
    </div>

    <button
      className="w-full py-2.5 rounded-full font-montserrat font-semibold text-[13px] transition-colors duration-200 cursor-pointer"
      style={{
        border: `1px solid ${item.accentColor}44`,
        color: item.accentColor,
        background: `${item.accentColor}08`,
      }}
    >
      Build This Style
    </button>
  </div>
);

const Gallery = () => {
  useGSAP(() => {
    gsap.from("#gallery-title", {
      scale: 1.3,
      scrollTrigger: {
        trigger: "#gallery-title",
        scrub: true,
      },
    });
  }, {});

  return (
    <section
      id="gallery"
      className="bg-[#080808] w-full py-[160px] max-lg:py-[80px] flex justify-center items-center border-t border-[#1a1a1a]"
    >
      <div className="w-[90%] max-w-[1200px] flex flex-col gap-[64px] items-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-montserrat text-[#00CFFF] text-[12px] font-bold tracking-[0.2em] uppercase">
            Inspiration
          </span>
          <h2
            id="gallery-title"
            className="font-montserrat font-black text-white text-[clamp(36px,5vw,64px)] leading-none tracking-tight"
          >
            Every Screen,{" "}
            <span style={{ WebkitTextStroke: "2px #00CFFF", color: "transparent" }}>
              A World
            </span>
          </h2>
          <p className="font-montserrat text-[#666] text-[18px] max-w-[500px] leading-[1.6]">
            Browse community-built cases or start with a blank slate — it&apos;s all yours.
          </p>
        </div>

        <div className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6 w-full">
          {galleryItems.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>

        <button className="border border-[#333] text-white font-montserrat font-bold text-[16px] px-10 py-4 rounded-full hover:border-[#00CFFF] hover:text-[#00CFFF] transition-colors duration-200 cursor-pointer">
          View All Designs
        </button>
      </div>
    </section>
  );
};

export default Gallery;
