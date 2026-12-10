import { useEffect, useRef } from "react";

import fishAsset from "@/assets/fish-school.webp.asset.json";
import whaleAsset from "@/assets/humpback-whale.webp.asset.json";
import kelpAsset from "@/assets/kelp-seabed.webp.asset.json";
import floorAsset from "@/assets/ocean-floor.webp.asset.json";
import surfaceAsset from "@/assets/ocean-surface.webp.asset.json";

/** Deepest depth shown on the gauge, in metres, when the page is scrolled to its end. */
export const MAX_DEPTH_METERS = 1000;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// Index-derived values keep server and browser markup identical (no Math.random at render).
const BUBBLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 7) % 100,
  size: 4 + ((i * 7) % 11),
  duration: 10 + ((i * 5) % 9),
  delay: -((i * 23) % 17),
}));

const SCHOOLS = [
  { top: "16%", width: "clamp(140px, 17vw, 260px)", duration: 46, delay: -8, opacity: 0.9, blur: 0 },
  { top: "52%", width: "clamp(90px, 10vw, 160px)", duration: 64, delay: -40, opacity: 0.55, blur: 1 },
  { top: "74%", width: "clamp(170px, 21vw, 320px)", duration: 38, delay: -22, opacity: 0.95, blur: 0 },
];

export function OceanScene() {
  const whaleRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const fishRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLSpanElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let x = 27;
    let y = 30;
    let tilt = 0;
    let flip = 1;
    let facing = 1;
    let velocity = 0;
    let lastScroll = window.scrollY;

    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const scroll = window.scrollY;
      const p = max > 0 ? clamp(scroll / max, 0, 1) : 0;

      // The whale sweeps side to side while sinking with the visitor.
      const whale = whaleRef.current;
      // Keep the whole whale on screen: the sweep is narrower when the whale is wide.
      const halfWidth = whale ? (whale.offsetWidth / 2 / window.innerWidth) * 100 : 25;
      const sweep = Math.max(4, 48 - halfWidth);
      const targetX = 50 - sweep * Math.cos(p * Math.PI * 3);
      // On narrow screens the whale starts below the headline instead of beside it.
      const narrow = window.innerWidth < 640;
      const targetY = narrow ? 60 + 12 * p : 30 + 38 * p;
      const ease = reduce ? 1 : 0.055;
      const dx = targetX - x;
      x += dx * ease;
      y += (targetY - y) * ease;

      velocity += (scroll - lastScroll - velocity) * 0.12;
      lastScroll = scroll;
      // Nose dips when diving, lifts when rising (image faces left).
      const targetTilt = reduce ? 0 : clamp(-velocity * 1.1, -26, 26);
      tilt += (targetTilt - tilt) * 0.07;

      if (Math.abs(dx) > 0.35) facing = dx > 0 ? -1 : 1;
      flip += (facing - flip) * (reduce ? 1 : 0.1);

      if (whale) {
        // Turning is a rotation around the whale's own vertical axis, applied before the tilt.
        const turn = ((1 - flip) / 2) * 180;
        whale.style.transform = `translate3d(${x}vw, ${y}vh, 0) translate(-50%, -50%) rotate(${(tilt * flip).toFixed(2)}deg) rotateY(${turn.toFixed(1)}deg) scale(${(1 - 0.22 * p).toFixed(3)})`;
      }
      if (darkRef.current) darkRef.current.style.opacity = String(0.2 + p * 0.62);
      if (fishRef.current) fishRef.current.style.transform = `translate3d(0, ${-p * 22}vh, 0)`;
      const seabed = clamp((p - 0.72) / 0.28, 0, 1);
      if (floorRef.current) {
        floorRef.current.style.opacity = String(seabed);
        floorRef.current.style.transform = `translate3d(0, ${(1 - seabed) * 30}%, 0)`;
      }
      if (markerRef.current) markerRef.current.style.top = `${p * 100}%`;
      if (depthRef.current) depthRef.current.textContent = String(Math.round(p * MAX_DEPTH_METERS));

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Tapping the water releases a puff of bubbles.
    const onPointer = (e: PointerEvent) => {
      const layer = burstRef.current;
      if (!layer || reduce) return;
      for (let i = 0; i < 7; i++) {
        const b = document.createElement("span");
        const size = 6 + Math.random() * 14;
        b.className = "ocean-burst";
        b.style.width = `${size}px`;
        b.style.height = `${size}px`;
        b.style.left = `${e.clientX + (Math.random() - 0.5) * 40}px`;
        b.style.top = `${e.clientY + (Math.random() - 0.5) * 30}px`;
        b.style.setProperty("--bx", `${(Math.random() - 0.5) * 90}px`);
        b.style.animationDelay = `${i * 60}ms`;
        b.addEventListener("animationend", () => b.remove());
        layer.appendChild(b);
      }
    };
    window.addEventListener("pointerdown", onPointer);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-abyss">
        <img
          src={surfaceAsset.url}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="ocean-drift absolute inset-0 size-full object-cover"
        />
        <div className="ocean-caustics absolute -inset-[10%]" />
        <div className="ocean-rays absolute -inset-x-[20%] -top-[10%] h-[120%]" />
        <div ref={darkRef} className="absolute inset-0 bg-abyss" style={{ opacity: 0.2 }} />

        {/* Sea floor rises into view near the end of the dive */}
        <div
          ref={floorRef}
          className="absolute inset-x-0 bottom-0 h-[70vh]"
          style={{ opacity: 0 }}
        >
          <img
            src={floorAsset.url}
            alt=""
            loading="lazy"
            width={1792}
            height={1008}
            className="size-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
          />
        </div>

        <div ref={fishRef} className="absolute inset-0">
          {SCHOOLS.map((s) => (
            <div
              key={s.top}
              className="fish-swim absolute left-0"
              style={{
                top: s.top,
                width: s.width,
                opacity: s.opacity,
                filter: s.blur ? `blur(${s.blur}px)` : undefined,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
              }}
            >
              <img
                src={fishAsset.url}
                alt=""
                width={800}
                height={537}
                className="fish-wiggle h-auto w-full brightness-75"
              />
            </div>
          ))}
        </div>

        <div
          ref={whaleRef}
          data-testid="whale"
          className="absolute top-0 left-0 w-[78vw] max-w-[640px] will-change-transform sm:w-[50vw]"
          style={{ transform: "translate3d(27vw, 30vh, 0) translate(-50%, -50%)" }}
        >
          <img
            src={whaleAsset.url}
            alt=""
            width={1300}
            height={866}
            className="whale-bob whale-skin h-auto w-full"
          />
        </div>

        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="ocean-bubble"
            style={{
              left: `${b.left}%`,
              width: b.size,
              height: b.size,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}

        <div className="ocean-vignette absolute inset-0" />
      </div>

      {/* Bubbles released where the visitor taps */}
      <div ref={burstRef} aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden" />

      {/* Depth gauge */}
      <div
        className="pointer-events-none fixed top-1/2 left-3 z-30 hidden h-[46vh] -translate-y-1/2 items-stretch gap-3 sm:flex md:left-6"
        dir="ltr"
      >
        <div className="relative w-px bg-border">
          <div
            ref={markerRef}
            className="absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
            style={{ top: "0%" }}
          />
        </div>
        <div className="flex flex-col justify-between text-xs text-muted-foreground">
          <span>السطح</span>
          <span className="text-sm font-medium text-foreground" dir="rtl">
            العمق <span ref={depthRef} data-testid="depth">0</span> م
          </span>
          <span>القاع</span>
        </div>
      </div>
    </>
  );
}

/** Real sea plants that sway at the very bottom of the page. */
export function KelpBed() {
  return (
    <div aria-hidden className="pointer-events-none relative mt-6 h-[38vw] max-h-[420px] min-h-[180px] overflow-hidden">
      <img
        src={kelpAsset.url}
        alt=""
        loading="lazy"
        width={1100}
        height={733}
        className="kelp-sway absolute bottom-0 left-[-4%] h-full w-auto max-w-none brightness-[0.6]"
      />
      <img
        src={kelpAsset.url}
        alt=""
        loading="lazy"
        width={1100}
        height={733}
        className="kelp-sway absolute right-[-6%] bottom-0 h-[85%] w-auto max-w-none -scale-x-100 brightness-50 [animation-delay:-4s]"
      />
    </div>
  );
}
