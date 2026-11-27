import { Check, X, Star, Heart, MessageCircle, Send } from "lucide-react";
import { cx } from "./ui";

// Coded 9:16 ad creatives. These replace stock photography: every visual
// on the site is one of the ad formats an ecom brand actually runs.
//
// All inner sizes use `cqw` (container query width), so a card looks the
// same at any width. Set the width from outside with `className`.
//
// variant: "ugc" | "notes" | "versus" | "review" | "headline" | "polished"

const sz = (n) => ({ fontSize: `${n}cqw` });

function FeedHeader({ tone = "light" }) {
  const text = tone === "light" ? "text-white" : "text-black";
  return (
    <div className={cx("absolute inset-x-0 top-0 z-20 flex items-center gap-[2.6cqw] p-[4.6cqw]", text)}>
      <span
        className={cx(
          "grid size-[8.4cqw] place-items-center rounded-full font-display font-bold",
          tone === "light" ? "bg-acid text-black" : "bg-black text-acid",
        )}
        style={sz(4.2)}
      >
        b
      </span>
      <span className="leading-[1.15]">
        <span className="block font-semibold" style={sz(3.7)}>
          Sponsored
        </span>
        <span className="block opacity-60" style={sz(2.9)}>
          Shop now
        </span>
      </span>
    </div>
  );
}

function ShopBar({ tone = "light" }) {
  return (
    <div
      className={cx(
        "absolute inset-x-[4.6cqw] bottom-[4.6cqw] z-20 flex items-center justify-between rounded-[3cqw] px-[4cqw] py-[3cqw] font-semibold backdrop-blur-md",
        tone === "light" ? "bg-white/12 text-white" : "bg-black/10 text-black",
      )}
      style={sz(3.5)}
    >
      Shop now
      <span aria-hidden="true">›</span>
    </div>
  );
}

/** Simple product silhouette built from two rounded blocks. */
function Bottle({ className }) {
  return (
    <div className={cx("flex flex-col items-center", className)} aria-hidden="true">
      <div className="h-[7cqw] w-[13cqw] rounded-t-[2cqw] bg-gradient-to-b from-white/50 to-white/20" />
      <div className="relative h-[40cqw] w-[25cqw] overflow-hidden rounded-[4.5cqw] bg-gradient-to-br from-white/30 via-white/10 to-white/[0.03] ring-1 ring-white/20">
        <div className="absolute inset-y-0 left-[3cqw] w-[2.4cqw] bg-white/25 blur-[1.2cqw]" />
        <div className="absolute inset-x-[3cqw] top-[13cqw] h-[14cqw] rounded-[1.6cqw] bg-acid/90" />
      </div>
    </div>
  );
}

function Ugc({ hook = "I stopped buying these until I saw what was actually in them" }) {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_18%,#3a3d2a_0%,#191a15_45%,#0b0b0a_100%)]" />
      {/* Out-of-focus subject, the way a selfie frame reads at thumbnail size */}
      <div className="absolute left-1/2 top-[25%] size-[40cqw] -translate-x-1/2 rounded-full bg-[#d9c7b2]/45 blur-[7cqw]" />
      <div className="absolute left-1/2 top-[50%] h-[60cqw] w-[78cqw] -translate-x-1/2 rounded-[45%] bg-[#8a8f7a]/30 blur-[9cqw]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
      <FeedHeader />

      {/* Caption blocks, feed-native style */}
      <div className="absolute inset-x-[6cqw] top-[41%] z-10 flex flex-col items-center gap-[1.4cqw] text-center">
        {splitLines(hook, 3).map((line, i) => (
          <span
            key={i}
            className={cx(
              "rounded-[1.6cqw] px-[2.6cqw] py-[1cqw] font-bold leading-tight",
              i === 1 ? "bg-acid text-black" : "bg-white text-black",
            )}
            style={sz(5)}
          >
            {line}
          </span>
        ))}
      </div>

      <div className="absolute bottom-[23cqw] right-[4.6cqw] z-10 flex flex-col items-center gap-[4cqw] text-white/90">
        <Heart style={{ width: "6.4cqw", height: "6.4cqw" }} />
        <MessageCircle style={{ width: "6.4cqw", height: "6.4cqw" }} />
        <Send style={{ width: "6cqw", height: "6cqw" }} />
      </div>

      <div className="absolute inset-x-[4.6cqw] bottom-[17.5cqw] z-10 h-[0.8cqw] rounded-full bg-white/20">
        <div className="h-full w-[38%] rounded-full bg-acid" />
      </div>
      <ShopBar />
    </>
  );
}

function Notes({
  title = "things I wish I knew before buying another one",
  lines = ["it's the formula, not the dose", "cheap ones cut it with filler", "this one shows the lab report"],
}) {
  return (
    <>
      <div className="absolute inset-0 bg-[#f6f5ef]" />
      <div className="absolute inset-0 flex flex-col p-[6.5cqw] pt-[8cqw] text-black">
        <div className="flex items-center justify-between font-medium text-black/45" style={sz(3.4)}>
          <span>‹ Notes</span>
          <span>Done</span>
        </div>
        <p className="mt-[7cqw] font-display font-bold leading-[1.02] tracking-tight" style={sz(8.6)}>
          {title}
        </p>
        <ul className="mt-[6.5cqw] flex flex-col gap-[4.4cqw]">
          {lines.map((line, i) => (
            <li key={line} className="flex items-start gap-[2.8cqw] leading-snug" style={sz(4.5)}>
              <span className="mt-[0.9cqw] grid size-[4.6cqw] shrink-0 place-items-center rounded-full border-[0.45cqw] border-black/70">
                {i < 2 && <span className="size-[2.2cqw] rounded-full bg-black/80" />}
              </span>
              <span className={cx(i === 2 && "bg-acid px-[1cqw] font-semibold")}>{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between rounded-[3cqw] bg-black px-[4cqw] py-[3.2cqw] font-semibold text-white" style={sz(3.5)}>
          See the report
          <span aria-hidden="true">›</span>
        </div>
      </div>
    </>
  );
}

function Versus({
  rows = ["Third-party tested", "Full doses listed", "No proprietary blend", "30-day refund"],
}) {
  return (
    <>
      <div className="absolute inset-0 bg-[#101010]" />
      <div className="absolute inset-0 flex flex-col p-[6cqw] pt-[9cqw] text-white">
        <p className="font-display font-bold leading-[0.98] tracking-tight" style={sz(9.4)}>
          Us vs. the other guys
        </p>
        <div className="mt-[6cqw] grid grid-cols-[1fr_15cqw_15cqw] items-center gap-y-[0.5cqw]" style={sz(3.5)}>
          <span />
          <span className="rounded-t-[2.4cqw] bg-acid py-[2.4cqw] text-center font-bold text-black">Us</span>
          <span className="py-[2.4cqw] text-center text-white/45">Them</span>
          {rows.map((row, i) => (
            <RowFragment key={row} row={row} last={i === rows.length - 1} />
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between rounded-[3cqw] bg-acid px-[4cqw] py-[3.2cqw] font-semibold text-black" style={sz(3.5)}>
          Compare labels
          <span aria-hidden="true">›</span>
        </div>
      </div>
    </>
  );
}

function RowFragment({ row, last }) {
  const icon = { width: "4.6cqw", height: "4.6cqw" };
  return (
    <>
      <span className="border-t border-white/10 py-[3.6cqw] pr-[2cqw] leading-tight text-white/85">{row}</span>
      <span className={cx("grid h-full place-items-center bg-acid text-black", last && "rounded-b-[2.4cqw]")}>
        <Check style={icon} strokeWidth={3} />
      </span>
      <span className="grid h-full place-items-center border-t border-white/10 text-white/35">
        <X style={icon} strokeWidth={2.5} />
      </span>
    </>
  );
}

function Review({ quote = "Third brand I tried. First one I reordered." }) {
  return (
    <>
      <div className="absolute inset-0 bg-acid" />
      <div className="absolute inset-0 flex flex-col p-[7cqw] pt-[9cqw] text-black">
        <div className="flex gap-[1cqw]">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} fill="currentColor" strokeWidth={0} style={{ width: "6.4cqw", height: "6.4cqw" }} />
          ))}
        </div>
        <p className="mt-[7cqw] font-serif italic leading-[1.02] tracking-tight" style={sz(13)}>
          “{quote}”
        </p>
        <p className="mt-[6cqw] font-semibold" style={sz(3.6)}>
          Verified buyer
        </p>
        <p className="opacity-60" style={sz(3.2)}>
          4 months in
        </p>
        <div className="mt-auto flex items-center justify-between rounded-[3cqw] bg-black px-[4cqw] py-[3.2cqw] font-semibold text-white" style={sz(3.5)}>
          Read 2,000+ reviews
          <span aria-hidden="true">›</span>
        </div>
      </div>
    </>
  );
}

function Headline({ hook = "Stop scrolling if your 3pm crash has a snack habit.", callout, proof }) {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_100%,#26290f_0%,#0d0d0d_70%)]" />
      <FeedHeader />
      <div className="absolute inset-x-[6cqw] top-[16%]">
        {callout && (
          <span className="mb-[3.4cqw] inline-block rounded-full bg-acid px-[3.2cqw] py-[1.2cqw] font-semibold text-black" style={sz(3.6)}>
            {callout}
          </span>
        )}
        <p className="font-display font-bold leading-[0.96] tracking-tight text-white" style={sz(10.5)}>
          {hook}
        </p>
      </div>
      <Bottle className={cx("absolute left-1/2 -translate-x-1/2", proof ? "bottom-[31cqw]" : "bottom-[21cqw]")} />
      {proof && (
        <p className="absolute inset-x-[4.6cqw] bottom-[19.5cqw] flex items-center justify-center gap-[1.6cqw] text-white/85" style={sz(3.4)}>
          <Star fill="currentColor" strokeWidth={0} className="text-acid" style={{ width: "3.8cqw", height: "3.8cqw" }} />
          {proof}
        </p>
      )}
      <ShopBar />
    </>
  );
}

/** A real creative: drop an image or video in /public and pass its path. */
function Media({ src, poster, alt = "" }) {
  return /\.(mp4|webm|mov)$/i.test(src) ? (
    <video className="absolute inset-0 size-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
  ) : (
    <img className="absolute inset-0 size-full object-cover" src={src} alt={alt} loading="lazy" decoding="async" />
  );
}

function Polished({ tagline = "Elevate your ritual." }) {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_42%,#3b3b36_0%,#141412_55%,#050505_100%)]" />
      <div className="absolute left-1/2 top-[8%] h-[70%] w-[38cqw] -translate-x-1/2 bg-gradient-to-b from-white/12 to-transparent blur-[6cqw]" />
      <Bottle className="absolute left-1/2 top-[27%] -translate-x-1/2" />
      <div className="absolute left-1/2 top-[61.5%] h-[3cqw] w-[44cqw] -translate-x-1/2 rounded-[50%] bg-black/70 blur-[2cqw]" />
      <p className="absolute inset-x-0 top-[70%] text-center font-serif italic text-white/90" style={sz(8.2)}>
        {tagline}
      </p>
      <div className="absolute inset-x-[12cqw] bottom-[7cqw] h-px bg-white/15" />
    </>
  );
}

/** Break a sentence into roughly equal lines for the caption blocks. */
function splitLines(text, count) {
  const words = text.split(" ");
  const per = Math.ceil(words.length / count);
  const lines = [];
  for (let i = 0; i < words.length; i += per) lines.push(words.slice(i, i + per).join(" "));
  return lines;
}

const variants = {
  ugc: Ugc,
  notes: Notes,
  versus: Versus,
  review: Review,
  headline: Headline,
  polished: Polished,
  media: Media,
};

const AdCard = ({ variant = "ugc", className, label, ...props }) => {
  const Body = variants[variant] ?? Ugc;
  return (
    <div
      role="img"
      aria-label={label ?? `Example ${variant} ad creative`}
      className={cx("relative aspect-[9/16] select-none [container-type:inline-size]", className)}
    >
      {/* Inner frame: cqw units only resolve on descendants of the container. */}
      <div className="absolute inset-0 overflow-hidden rounded-[7cqw] border border-white/12 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <Body {...props} />
      </div>
    </div>
  );
};

export default AdCard;
