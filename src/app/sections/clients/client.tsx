"use client";
import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "I put a photo of my dog on the screen and it sits next to a minifig version of myself. It's the most personal thing I own. The LED glow at night is perfect.",
    name: "Alex M.",
    location: "Toronto, Canada",
    rating: 5,
  },
  {
    quote:
      "Got three of these as desk pieces for our game studio. Everyone who visits asks about them immediately. The build quality is seriously impressive.",
    name: "Sarah K.",
    location: "London, UK",
    rating: 5,
  },
  {
    quote:
      "Ordered one for my son's birthday with his favourite anime character on the screen. He lost his mind. Already ordered two more for myself.",
    name: "James T.",
    location: "Sydney, Australia",
    rating: 5,
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#00CFFF">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
);

const TestimonialCard = ({ item, zIndex }: { item: typeof testimonials[0]; zIndex: number }) => (
  <div
    className="rounded-[24px] p-8 max-sm:p-6 sticky top-[100px] flex flex-col justify-between gap-8"
    style={{
      background: "#111",
      border: "1px solid #1f1f1f",
      height: 280,
      zIndex,
    }}
  >
    <div className="flex flex-col gap-4">
      <StarRating count={item.rating} />
      <p className="font-montserrat text-[#bbb] text-[18px] max-md:text-[15px] leading-[1.6] font-medium">
        &ldquo;{item.quote}&rdquo;
      </p>
    </div>
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-montserrat font-bold text-[#0D0D0D] text-[16px]"
          style={{ background: "#00CFFF" }}
        >
          {item.name[0]}
        </div>
        <div>
          <p className="font-montserrat font-bold text-white text-[15px]">{item.name}</p>
          <p className="font-montserrat text-[#555] text-[12px]">{item.location}</p>
        </div>
      </div>
      <span className="font-montserrat text-[#00CFFF] text-[11px] font-semibold tracking-widest uppercase bg-[#00CFFF18] border border-[#00CFFF33] px-2.5 py-1 rounded-full">
        Verified
      </span>
    </div>
  </div>
);

const Testimonials = () => {
  useGSAP(() => {
    gsap.from("#testimonials-title", {
      scale: 1.3,
      scrollTrigger: {
        trigger: "#testimonials-title",
        scrub: true,
      },
    });
  });

  return (
    <section className="w-full py-[160px] max-lg:py-[80px] bg-[#080808] flex justify-center items-center border-t border-[#1a1a1a]">
      <div className="w-[90%] max-w-[1200px] flex flex-col gap-[64px] items-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-montserrat text-[#00CFFF] text-[12px] font-bold tracking-[0.2em] uppercase">
            From Our Community
          </span>
          <h2
            id="testimonials-title"
            className="font-montserrat font-black text-white text-[clamp(36px,5vw,64px)] leading-none tracking-tight"
          >
            Builders Love It
          </h2>
        </div>

        <div className="w-[90%] max-lg:w-full relative flex flex-col gap-5">
          {testimonials.map((item, i) => (
            <TestimonialCard key={i} item={item} zIndex={i + 1} />
          ))}
        </div>

        <button className="bg-[#00CFFF] text-[#0D0D0D] font-montserrat font-bold text-[16px] px-10 py-4 rounded-full hover:bg-white transition-colors duration-200 cursor-pointer">
          Order Yours Now
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
