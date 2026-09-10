import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RetentionChart from "./RetentionChart";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance reveal for all stacked items
      gsap.from(".reveal-item", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] text-white py-6 md:py-8 border-t border-white/5 overflow-hidden flex items-center"
    >
      {/* Background Index Anchor */}
      <div className="absolute top-10 left-[-2%] text-[35vw] md:text-[35vw] font-black text-white/1 leading-none pointer-events-none select-none italic hidden sm:block">
        01
      </div>

      <div className="container relative z-10 px-6 sm:px-12 md:px-24 lg:px-40 mx-auto">
        {/* Changed to flex-col for a Top-Down layout */}
        <div className="flex flex-col space-y-6 md:space-y-8">
          {/* TOP: Massive Header Anchor */}
          <div className="w-full space-y-3">
            <div className="spec-line w-24 h-px bg-[#cbf902]" />
            <div className="font-mono text-[10px] tracking-[0.6em] text-[#cbf902] uppercase opacity-60">
              VoC_Research // Hook_Matrix // Structured_Testing
            </div>
            {/* Title expanded to full width for impact */}
            <h2 className="reveal-item text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-black uppercase italic leading-[0.9] tracking-[-0.03em]">
              The <span className="text-[#cbf902]">Creative Strategist</span>
            </h2>
          </div>

          {/* BOTTOM: Content Body & Metrics */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Paragraph + Metrics HUD (Spans 5 columns) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <p className="reveal-item text-base sm:text-lg md:text-xl lg:text-xl font-medium leading-[1.3] tracking-tight text-white/90">
                I turn Voice-of-Customer research into{" "}
                <span className="italic font-black border-b-2 border-[#cbf902]/30 text-white">
                  high-converting
                </span>{" "}
                hooks, angles and VSL structures — then prove which one wins with structured, one-variable-at-a-time testing before a single extra dollar of Meta spend gets scaled behind it.
              </p>

              <div className="grid grid-cols-2 gap-6 md:gap-8">
                <div className="reveal-item border-l border-white/10 pl-6 space-y-1.5 group hover:border-[#cbf902] transition-colors">
                  <span className="font-mono text-[8px] text-white/20 tracking-[0.4em] uppercase">
                    Metric_01
                  </span>
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl md:text-4xl font-black italic tracking-tighter leading-none">
                      2X+
                    </h4>
                    <span className="text-[10px] font-mono text-white/20 uppercase">
                      Scale
                    </span>
                  </div>
                  <p className="text-[10px] md:text-[11px] text-white/40 leading-relaxed font-mono uppercase">
                    Scaling cold Meta ad spend budgets while maintaining acquisition efficiency.
                  </p>
                </div>

                <div className="reveal-item border-l border-white/10 pl-6 space-y-1.5 group hover:border-[#cbf902] transition-colors">
                  <span className="font-mono text-[8px] text-white/20 tracking-[0.4em] uppercase">
                    Metric_02
                  </span>
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl md:text-4xl font-black italic tracking-tighter text-[#cbf902] leading-none">
                      4.5x
                    </h4>
                    <span className="text-[10px] font-mono text-white/20 uppercase">
                      Peak ROAS
                    </span>
                  </div>
                  <p className="text-[10px] md:text-[11px] text-white/40 leading-relaxed font-mono uppercase">
                    Achieved across VSL funnel architectures and direct-response campaigns.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Retention Chart — the hero visual (Spans 7 columns) */}
            <div className="reveal-item lg:col-span-7">
              <RetentionChart />
            </div>
          </div>

          {/* FOOTER: System Data Line */}
          <div className="reveal-item w-full pt-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-3 border-t border-white/5">
            <div className="font-mono text-[10px] text-white/20 tracking-[0.3em] uppercase">
              Location: Kathmandu, NP // 27.7172° N, 85.3240° E
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {["Direct Response", "VSL Scripting", "VoC Research", "Hook Testing", "Meta Ads"].map((tech) => (
                <span
                  key={tech}
                  className={`font-mono uppercase transition-all border px-2 py-1 sm:px-2.5 ${
                    tech === "VSL Scripting" || tech === "Meta Ads" || tech === "Hook Testing"
                      ? "text-[#cbf902] border-[#cbf902]/40 bg-[#cbf902]/5 shadow-[0_0_24px_rgba(203,249,2,0.08)] text-[8px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em]"
                      : "text-white/30 border-white/10 text-[7px] sm:text-[9px] tracking-[0.1em] sm:tracking-[0.15em] hover:text-[#cbf902] hover:border-[#cbf902]/40"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
