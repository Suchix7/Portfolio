import { useRef } from "react";
import { formats } from "../content";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "./motion";

// A band of formats and deliverables between hero and work. It drifts on
// its own, then speeds up and leans with the scroll so the page feels
// connected to the hand. The list is rendered twice for a seamless loop.
const Row = ({ hidden = false }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {formats.map((item, i) => (
      <li key={item} className="flex items-center">
        <span
          className={
            i % 3 === 1
              ? "px-7 font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] italic text-acid"
              : "display px-7 text-[clamp(1.6rem,3.1vw,2.5rem)] text-white/85"
          }
        >
          {item}
        </span>
        <span className="size-1.5 rotate-45 bg-white/25" aria-hidden="true" />
      </li>
    ))}
  </ul>
);

const Marquee = () => {
  const track = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const loop = gsap.to(track.current, { xPercent: -50, duration: 42, ease: "none", repeat: -1 });
      const skew = gsap.quickTo(track.current, "skewX", { duration: 0.5, ease: "power3.out" });

      const trigger = ScrollTrigger.create({
        onUpdate(self) {
          const v = self.getVelocity();
          const boost = 1 + Math.min(Math.abs(v) / 350, 6);
          skew(gsap.utils.clamp(-9, 9, v / -260));
          gsap.to(loop, { timeScale: boost, duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: 1, duration: 1.4, delay: 0.25, ease: "power2.out" });
          gsap.delayedCall(0.3, () => skew(0));
        },
      });

      return () => {
        trigger.kill();
        loop.kill();
      };
    });
    return () => mm.revert();
  });

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-coal/60 py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div ref={track} className="flex w-max whitespace-nowrap will-change-transform">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
};

export default Marquee;
