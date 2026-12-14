import { useMemo } from "react";

// Deterministic pseudo-random helper so stars/motes never jump or flicker on re-render or mobile scroll
const seeded = (seed) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const AmbientBackground = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: 85 }, (_, i) => {
        const size = seeded(i + 1) * 2.2 + 0.8;
        const isWarm = i % 5 === 0;
        const desktopOnly = i >= 45;
        return {
          id: i,
          left: `${seeded(i + 101) * 100}%`,
          top: `${seeded(i + 201) * 100}%`,
          size: `${size.toFixed(2)}px`,
          opacity: (seeded(i + 301) * 0.55 + 0.25).toFixed(2),
          duration: `${(seeded(i + 401) * 4 + 2.5).toFixed(2)}s`,
          delay: `${(seeded(i + 501) * 5).toFixed(2)}s`,
          isWarm,
          desktopOnly,
        };
      }),
    []
  );

  const shootingStars = useMemo(
    () => [
      { id: 1, top: "8%", left: "78%", width: 130, delay: "1.2s", duration: "6.5s", warm: true },
      { id: 2, top: "18%", left: "48%", width: 105, delay: "4.8s", duration: "7.8s", warm: false },
      { id: 3, top: "6%", left: "94%", width: 145, delay: "9.4s", duration: "7.2s", warm: true },
      { id: 4, top: "28%", left: "88%", width: 95, delay: "13.2s", duration: "8.4s", warm: false },
      { id: 5, top: "14%", left: "64%", width: 120, delay: "17.5s", duration: "6.8s", warm: true },
    ],
    []
  );

  const sunMotes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${seeded(i + 601) * 96 + 2}%`,
        top: `${seeded(i + 701) * 85 + 5}%`,
        size: `${(seeded(i + 801) * 5 + 3).toFixed(1)}px`,
        duration: `${(seeded(i + 901) * 10 + 12).toFixed(1)}s`,
        delay: `${(seeded(i + 1001) * 8).toFixed(1)}s`,
        desktopOnly: i >= 12,
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* ─── DARK MODE: Deep Night Sky, Twinkling Stars & Estrellas Fugaces ─── */}
      <div className="hidden h-full w-full dark:block">
        {/* Subtle zenith night-sky depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 50% -10%, hsl(226 42% 15% / 0.55), transparent 70%), radial-gradient(circle at 82% 12%, hsl(38 92% 55% / 0.08), transparent 36%)",
          }}
        />

        {/* Twinkling Stars */}
        {stars.map((star) => (
          <span
            key={star.id}
            className={`sky-star ${star.isWarm ? "sky-star-warm" : ""} ${
              star.desktopOnly ? "hidden md:block" : "block"
            }`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}

        {/* Estrellas Fugaces (Shooting Stars) */}
        {shootingStars.map((meteor) => (
          <span
            key={meteor.id}
            className={`shooting-star ${meteor.warm ? "shooting-star-warm" : ""}`}
            style={{
              top: meteor.top,
              left: meteor.left,
              width: `${meteor.width}px`,
              animationDelay: meteor.delay,
              animationDuration: meteor.duration,
            }}
          />
        ))}
      </div>

      {/* ─── LIGHT MODE: Original Golden-Hour Daylight Atmosphere ─── */}
      <div className="block h-full w-full dark:hidden">
        {/* Warm sunlit sky wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 88% 8%, hsl(38 95% 65% / 0.24), transparent 42%), radial-gradient(ellipse 70% 50% at 15% 18%, hsl(205 90% 78% / 0.18), transparent 55%), linear-gradient(180deg, hsl(42 60% 97% / 0.7) 0%, transparent 45%)",
          }}
        />

        {/* Architectural Solar Halo & Rotating Subtle Rays */}
        <div className="sun-halo absolute -top-28 -right-28 h-[340px] w-[340px] sm:-top-36 sm:-right-36 sm:h-[520px] sm:w-[520px]">
          <div className="sun-ring absolute inset-0 rounded-full border border-amber-500/15" />
          <div className="sun-ring-inner absolute inset-10 rounded-full border border-amber-500/20 sm:inset-16" />
          <div className="sun-core absolute inset-20 rounded-full bg-amber-400/20 blur-3xl sm:inset-28" />
        </div>

        {/* Soft Drifting Daylight Cloud Wisps */}
        <div className="cloud-wisp cloud-wisp-1" />
        <div className="cloud-wisp cloud-wisp-2" />
        <div className="cloud-wisp cloud-wisp-3 hidden md:block" />

        {/* Subtle Floating Sunlit Motes */}
        {sunMotes.map((mote) => (
          <span
            key={mote.id}
            className={`sun-mote ${mote.desktopOnly ? "hidden md:block" : "block"}`}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDuration: mote.duration,
              animationDelay: mote.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
};
