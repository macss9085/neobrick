"use client";
import React, { useRef, useState } from "react";

const DisplayCase = ({ imageUrl }: { imageUrl: string | null }) => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 420,
        userSelect: "none",
      }}
    >
      {/* Case outer shell */}
      <div
        style={{
          background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          borderRadius: 24,
          padding: "28px 24px 32px",
          boxShadow: "0 0 60px rgba(0,207,255,0.12), 0 0 120px rgba(0,207,255,0.06), inset 0 1px 0 rgba(255,255,255,0.08)",
          border: "1px solid rgba(0,207,255,0.2)",
        }}
      >
        {/* Case label bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: i === 0 ? "#00CFFF" : "rgba(255,255,255,0.15)",
                  boxShadow: i === 0 ? "0 0 6px #00CFFF" : "none",
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
              fontFamily: "var(--font-montserrat, sans-serif)",
            }}
          >
            Series 01
          </span>
        </div>

        {/* Minifigure bay */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 20,
          }}
        >
          {/* Minifigure silhouette */}
          <div
            style={{
              flex: "0 0 auto",
              width: 80,
              height: 140,
              borderRadius: 12,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* LEGO minifigure silhouette SVG */}
            <svg width="36" height="80" viewBox="0 0 36 80" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.25">
              <ellipse cx="18" cy="9" rx="8" ry="9" fill="white"/>
              <rect x="8" y="20" width="20" height="22" rx="4" fill="white"/>
              <rect x="2" y="21" width="6" height="16" rx="3" fill="white"/>
              <rect x="28" y="21" width="6" height="16" rx="3" fill="white"/>
              <rect x="10" y="44" width="7" height="22" rx="3" fill="white"/>
              <rect x="19" y="44" width="7" height="22" rx="3" fill="white"/>
              <rect x="9" y="65" width="9" height="8" rx="3" fill="white"/>
              <rect x="18" y="65" width="9" height="8" rx="3" fill="white"/>
            </svg>
          </div>

          {/* LED Screen */}
          <div
            style={{
              flex: 1,
              height: 140,
              borderRadius: 12,
              overflow: "hidden",
              position: "relative",
              border: "1px solid rgba(0,207,255,0.3)",
              background: imageUrl ? "transparent" : "#020c1b",
            }}
          >
            {/* Screen glow */}
            {imageUrl && (
              <div
                style={{
                  position: "absolute",
                  inset: -2,
                  borderRadius: 14,
                  boxShadow: "0 0 20px rgba(0,207,255,0.4), 0 0 40px rgba(0,207,255,0.2)",
                  pointerEvents: "none",
                  zIndex: 2,
                }}
              />
            )}

            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Custom display"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(1.1) saturate(1.2)",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  color: "rgba(0,207,255,0.4)",
                }}
              >
                {/* Scan-line overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,207,255,0.03) 2px, rgba(0,207,255,0.03) 4px)",
                    pointerEvents: "none",
                  }}
                />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M3 9h18M9 21V9"/>
                </svg>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-montserrat, sans-serif)",
                  }}
                >
                  Upload Image
                </span>
              </div>
            )}

            {/* Corner brackets */}
            {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) => {
              const isTop = corner.includes("top");
              const isLeft = corner.includes("left");
              return (
                <div
                  key={corner}
                  style={{
                    position: "absolute",
                    width: 10,
                    height: 10,
                    top: isTop ? 4 : "auto",
                    bottom: !isTop ? 4 : "auto",
                    left: isLeft ? 4 : "auto",
                    right: !isLeft ? 4 : "auto",
                    borderTop: isTop ? "1.5px solid rgba(0,207,255,0.6)" : "none",
                    borderBottom: !isTop ? "1.5px solid rgba(0,207,255,0.6)" : "none",
                    borderLeft: isLeft ? "1.5px solid rgba(0,207,255,0.6)" : "none",
                    borderRight: !isLeft ? "1.5px solid rgba(0,207,255,0.6)" : "none",
                    zIndex: 3,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Stud row at bottom */}
        <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
  };

  return (
    <section
      id="design"
      className="min-h-screen w-full bg-[#0D0D0D] flex items-center justify-center pt-[140px] max-sm:pt-[100px] pb-[80px] overflow-hidden"
    >
      <div className="w-[90%] max-w-[1200px] flex flex-col lg:flex-row items-center gap-16 max-lg:gap-12">

        {/* Left: Text + Upload */}
        <div className="flex-1 flex flex-col gap-8 max-lg:items-center max-lg:text-center">
          <div className="inline-flex items-center gap-2 bg-[#00CFFF]/10 border border-[#00CFFF]/20 rounded-full px-4 py-1.5 w-fit max-lg:w-fit">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00CFFF] animate-pulse" />
            <span className="text-[#00CFFF] font-montserrat text-[12px] font-semibold tracking-widest uppercase">
              Now Available
            </span>
          </div>

          <h1 className="font-montserrat font-black text-white leading-[1.0] tracking-tight">
            <span className="block text-[clamp(40px,6vw,80px)]">Your World.</span>
            <span className="block text-[clamp(40px,6vw,80px)]">
              Your{" "}
              <span
                style={{
                  WebkitTextStroke: "2px #00CFFF",
                  color: "transparent",
                }}
              >
                Display.
              </span>
            </span>
          </h1>

          <p className="font-montserrat text-[#999] text-[18px] max-sm:text-[15px] leading-[1.6] max-w-[480px]">
            Upload any image and watch it glow inside a hand-crafted LEGO®
            minifigure display case. Real LED screen. Real hardware.
            Shipped to your door.
          </p>

          {/* Upload area */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer group"
            style={{
              border: "2px dashed rgba(0,207,255,0.3)",
              borderRadius: 16,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              background: "rgba(0,207,255,0.03)",
              transition: "all 0.2s ease",
              maxWidth: 400,
              width: "100%",
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {uploadedImage ? (
              <>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(0,207,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="font-montserrat font-semibold text-[#00CFFF] text-[14px]">
                  Image loaded — see preview →
                </span>
                <span className="font-montserrat text-[#555] text-[12px]">
                  Click to change image
                </span>
              </>
            ) : (
              <>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(0,207,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="1.5">
                    <polyline points="16 16 12 12 8 16"/>
                    <line x1="12" y1="12" x2="12" y2="21"/>
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                  </svg>
                </div>
                <span className="font-montserrat font-semibold text-white text-[15px]">
                  Drop your image here
                </span>
                <span className="font-montserrat text-[#555] text-[12px]">
                  or click to browse — JPG, PNG, GIF
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#00CFFF] text-[#0D0D0D] font-montserrat font-bold text-[16px] px-8 py-4 rounded-full hover:bg-white transition-colors duration-200 cursor-pointer"
            >
              Design Your Case
            </button>
            <a
              href="#how-it-works"
              className="text-[#999] font-montserrat font-medium text-[14px] hover:text-white transition-colors duration-200 flex items-center gap-1"
            >
              How it works
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center gap-6 max-sm:gap-4 pt-2">
            {["Hand-crafted", "Real LED screen", "Ships worldwide"].map((label) => (
              <div key={label} className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="font-montserrat text-[#666] text-[12px] font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Display case preview */}
        <div className="flex-1 flex justify-center items-center">
          <DisplayCase imageUrl={uploadedImage} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
