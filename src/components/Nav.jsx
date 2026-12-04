import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "../content";
import { Button, cx } from "./ui";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu closes on Escape, on a tap outside it, and once the page
  // has been scrolled away from where it was opened.
  useEffect(() => {
    if (!open) return;
    const openedAt = window.scrollY;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPointer = (e) => !header.current?.contains(e.target) && setOpen(false);
    const onScroll = () => Math.abs(window.scrollY - openedAt) > 80 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cx(
          "mx-auto max-w-[1240px] rounded-2xl border transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled || open
            ? "border-white/10 bg-night/90 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-2 pl-3.5 pr-1.5 sm:gap-4 sm:pl-5 sm:pr-2">
          <a href="#top" className="flex min-w-0 items-center gap-2.5 whitespace-nowrap py-2.5 text-[0.9375rem] font-medium tracking-tight">
            <span className="size-2 shrink-0 rounded-full bg-acid animate-pulse-dot" aria-hidden="true" />
            {site.name}
            <span className="hidden text-white/45 sm:inline">/ {site.role}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm text-white/65 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button href="#contact" size="sm" className="max-[359px]:px-3">
              <span className="sm:hidden">Free audit</span>
              <span className="hidden sm:inline">Free creative audit</span>
            </Button>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/5 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className={cx(
            "grid transition-[grid-template-rows] duration-300 ease-out lg:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <ul className="border-t border-white/10 px-2 py-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-lg text-white/85 hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
