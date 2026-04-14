"use client";
import React, { useEffect, useRef, useState } from "react";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [animatingOut, setAnimatingOut] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Simulate loading progress
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(intervalRef.current!);
          setTimeout(() => {
            setAnimatingOut(true);
            setTimeout(() => setVisible(false), 800);
          }, 400);
          return 100;
        }
        // Ease-out feel: faster start, slower near end
        const remaining = 100 - prev;
        const increment = Math.max(0.5, remaining * 0.04);
        return Math.min(prev + increment, 100);
      });
    }, 30);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  if (!visible) return null;

  const pct = Math.floor(progress);
  const d1 = Math.floor(pct / 10);
  const d2 = pct % 10;

  // SVG circle progress ring
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="loading-screen"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: animatingOut ? 0 : 1,
        transition: "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        pointerEvents: animatingOut ? "none" : "all",
        fontFamily: "var(--font-montserrat, 'Montserrat', sans-serif)",
      }}
    >
      {/* Bouncing dot */}
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          backgroundColor: "#ff002f",
          marginBottom: 48,
          animation: "nb-bounce 0.9s ease-in-out infinite",
        }}
      />

      {/* SVG progress ring */}
      <div style={{ position: "relative", width: 160, height: 160 }}>
        <svg
          width="160"
          height="160"
          viewBox="0 0 160 160"
          style={{ transform: "rotate(-90deg)" }}
        >
          {/* Track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
          />
          {/* Progress */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#fff6df"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 0.05s linear" }}
          />
        </svg>

        {/* Percentage number */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#fff6df",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {d1}{d2}
            </span>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#fff6df",
                opacity: 0.5,
                marginBottom: 6,
                marginLeft: 2,
              }}
            >
              %
            </span>
          </div>
        </div>
      </div>

      {/* Brand name */}
      <div
        style={{
          marginTop: 40,
          letterSpacing: "0.25em",
          fontSize: 13,
          fontWeight: 700,
          color: "#fff6df",
          opacity: 0.4,
          textTransform: "uppercase",
        }}
      >
        NeoBrick
      </div>

      <style>{`
        @keyframes nb-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
