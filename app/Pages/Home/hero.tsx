"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowUpRight } from "lucide-react";
import { CORE_PROGRAMME_COUNT, PROGRAMMES } from "@/app/data/programmes";

// A deterministic price path drawn as candles. It ends on a tall bullish
// candle, the same gesture as the lime "i" in the Derivion wordmark.
const CANDLES: { o: number; c: number; h: number; l: number }[] = [
  { o: 62, c: 58, h: 66, l: 55 },
  { o: 58, c: 63, h: 65, l: 56 },
  { o: 63, c: 60, h: 66, l: 57 },
  { o: 60, c: 54, h: 61, l: 51 },
  { o: 54, c: 57, h: 59, l: 52 },
  { o: 57, c: 52, h: 58, l: 48 },
  { o: 52, c: 48, h: 54, l: 45 },
  { o: 48, c: 53, h: 55, l: 46 },
  { o: 53, c: 50, h: 56, l: 48 },
  { o: 50, c: 56, h: 58, l: 49 },
  { o: 56, c: 61, h: 63, l: 54 },
  { o: 61, c: 59, h: 64, l: 57 },
  { o: 59, c: 66, h: 68, l: 58 },
  { o: 66, c: 64, h: 69, l: 62 },
  { o: 64, c: 72, h: 74, l: 63 },
  { o: 72, c: 88, h: 94, l: 70 },
];

function CandleSequence({ className = "" }: { className?: string }) {
  const w = 320;
  const h = 150;
  const step = w / CANDLES.length;
  const body = step * 0.5;
  const y = (v: number) => h - ((v - 40) / 56) * h;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMid meet">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#E5E5E5" strokeDasharray="2 6" />
      ))}
      {CANDLES.map((k, i) => {
        const up = k.c >= k.o;
        const color = up ? "#A8FF24" : "#ED1654";
        const cx = step * i + step / 2;
        const top = y(Math.max(k.o, k.c));
        const bottom = y(Math.min(k.o, k.c));
        return (
          <g key={i} className="candle" style={{ animationDelay: `${240 + i * 55}ms` }}>
            <line x1={cx} x2={cx} y1={y(k.h)} y2={y(k.l)} stroke={color} strokeWidth="1.5" />
            <rect
              x={cx - body / 2}
              y={top}
              width={body}
              height={Math.max(bottom - top, 3)}
              rx={body * 0.28}
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function Hero() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoSource = "/Home/derivion-hero-video-1.mp4";

    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [hasVideoFrame, setHasVideoFrame] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const desktop = window.matchMedia("(min-width: 768px)");

        const syncPlayback = () => {
            if (reducedMotion.matches || !desktop.matches) {
                video.pause();
                video.autoplay = false;
                return;
            }

            if (!video.src) video.src = videoSource;
            video.autoplay = true;
            void video.play().catch(() => setIsPlaying(false));
        };

        syncPlayback();
        desktop.addEventListener("change", syncPlayback);
        reducedMotion.addEventListener("change", syncPlayback);

        return () => {
            desktop.removeEventListener("change", syncPlayback);
            reducedMotion.removeEventListener("change", syncPlayback);
        };
    }, []);

    const togglePlay = () => {
        if (!videoRef.current) return;

        if (videoRef.current.paused) {
            if (!videoRef.current.src) videoRef.current.src = videoSource;
            void videoRef.current.play().catch((error: unknown) => {
                console.error("Unable to play the homepage hero video.", error);
                setIsPlaying(false);
            });
        } else {
            videoRef.current.pause();
        }
    };

    const toggleMute = () => {
        if (!videoRef.current) return;

        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
    };

    const toggleFullscreen = () => {
        if (!videoRef.current) return;

        const fullscreenAction = document.fullscreenElement
            ? document.exitFullscreen()
            : videoRef.current.requestFullscreen();
        void fullscreenAction.catch((error: unknown) => {
            console.error("Unable to change hero video fullscreen mode.", error);
        });
    };

    const controlClass =
        "d-glass flex h-11 w-11 items-center justify-center rounded-full text-black transition-transform hover:scale-105";

    const avatars = ["/Home/sudhanshu%20(2).png", "/Home/nishant%20(2).png", "/Home/aaryan.png", "/Home/sonia.png"];
    const thumbs = PROGRAMMES.slice(0, 3);
    const partners = [
        { name: "Chandigarh University", logo: "/partners/chandigarh-university.png" },
        { name: "Jaipuria Institute of Management", logo: "/partners/jaipuria.png" },
        { name: "DOLA", logo: "/partners/dola.png" },
        { name: "Zenithwave Capital", logo: "/partners/zenithwave-capital.png" },
        { name: "ZISHI", logo: "/partners/zishi.png" },
    ];

    return (
        <section aria-labelledby="hero-heading" className="relative w-full overflow-hidden text-black">
            {/* Soft brand light behind the headline */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-40 h-[640px]"
                style={{
                    background:
                        "radial-gradient(ellipse 50% 60% at 30% 30%, rgba(237,22,84,0.10), transparent 70%), radial-gradient(ellipse 45% 55% at 72% 25%, rgba(168,255,36,0.18), transparent 70%)",
                }}
            />

            <div className="d-container relative pt-12 text-center sm:pt-16">
                <div className="rise-in mx-auto inline-flex items-center gap-3 rounded-full border border-[#ECECEC] bg-white py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)]">
                    <span className="flex -space-x-2">
                        {avatars.map((src) => (
                            <span key={src} className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-[#ECECEC]">
                                <Image src={src} alt="" fill sizes="28px" className="object-cover object-top" />
                            </span>
                        ))}
                    </span>
                    <span className="text-[0.8125rem] font-medium text-[#404040]">
                        <span className="font-semibold text-black">100%</span> Practitioner focus
                    </span>
                </div>

                <h1 id="hero-heading" className="type-display rise-in mx-auto mt-8 max-w-5xl text-[2.875rem] [animation-delay:80ms] sm:text-7xl lg:text-[5.5rem]">
                    Derivion
                    <span className="block text-[#A3A3A3]">Enabling trained risk</span>
                </h1>

                <p className="rise-in mx-auto mt-7 max-w-[40rem] text-base leading-relaxed text-[#525252] [animation-delay:160ms] sm:text-lg">
                    Derivion delivers practitioner-led education in financial markets,
                    trading, risk management, digital payment safety and AI awareness
                    to help learners build practical knowledge and informed decision-making skills.
                </p>

                <div className="rise-in mt-9 flex flex-col justify-center gap-3 [animation-delay:240ms] sm:flex-row">
                    <Link href="/programs" className="d-btn d-btn-primary">Explore programmes</Link>
                    <Link href="/about" className="d-btn d-btn-outline">About Derivion</Link>
                </div>
            </div>

            {/* Media banner with floating cards */}
            <div className="d-container relative mt-12 sm:mt-14">
                <div className="rise-in relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[#E8E8E6] [animation-delay:320ms] sm:aspect-[16/9] sm:rounded-[2.5rem] lg:aspect-[16/7.5]">
                    <Image
                        src="/Home/hero-section.jpg"
                        alt="A person taking notes beside stacks of coins, a calculator and a laptop showing a bar chart"
                        fill
                        sizes="(max-width: 1280px) 100vw, 1184px"
                        preload
                        className="object-cover"
                    />
                    <video
                        ref={videoRef}
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hasVideoFrame ? "opacity-100" : "opacity-0"}`}
                        muted
                        loop
                        playsInline
                        preload="none"
                        onPlay={() => {
                            setIsPlaying(true);
                            setHasVideoFrame(true);
                        }}
                        onPause={() => setIsPlaying(false)}
                    >
                        Your browser does not support embedded videos.
                    </video>

                    {/* Candle card */}
                    <div className="d-glass absolute bottom-4 left-4 w-[15rem] rounded-[1.5rem] p-4 sm:bottom-8 sm:left-8 sm:w-[18rem] sm:p-5">
                        <div className="flex items-baseline justify-between">
                            <span className="type-heading tabular text-3xl">100%</span>
                            <span className="rounded-full bg-[#A8FF24] px-2.5 py-1 text-[11px] font-semibold text-black">Practitioner focus</span>
                        </div>
                        <CandleSequence className="mt-3 h-20 w-full" />
                    </div>

                    {/* Programmes card */}
                    <Link
                        href="/programs"
                        className="d-glass group absolute right-4 top-4 hidden w-[17rem] items-center gap-4 rounded-[1.5rem] p-3 pr-4 transition-transform hover:-translate-y-0.5 sm:right-8 sm:top-8 sm:flex"
                    >
                        <span className="flex -space-x-3">
                            {thumbs.map((prog) => (
                                <span key={prog.id} className="relative h-12 w-12 overflow-hidden rounded-2xl border-2 border-white bg-[#ECECEC]">
                                    <Image src={prog.heroImage} alt="" fill sizes="48px" className="object-cover" />
                                </span>
                            ))}
                        </span>
                        <span className="text-left">
                            <span className="type-heading tabular block text-2xl leading-none">{CORE_PROGRAMME_COUNT}</span>
                            <span className="mt-1 block text-xs font-medium text-[#525252]">Core programmes</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 sm:bottom-8 sm:right-8">
                        <button type="button" onClick={togglePlay} aria-label={isPlaying ? "Pause hero video" : "Play hero video"} className={controlClass}>
                            {isPlaying ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
                        </button>
                        <button type="button" onClick={toggleMute} aria-label={isMuted ? "Unmute hero video" : "Mute hero video"} className={`${controlClass} hidden sm:flex`}>
                            {isMuted ? <VolumeX aria-hidden="true" className="h-4 w-4" /> : <Volume2 aria-hidden="true" className="h-4 w-4" />}
                        </button>
                        <button type="button" onClick={toggleFullscreen} aria-label="View hero video fullscreen" className={`${controlClass} hidden sm:flex`}>
                            <Maximize aria-hidden="true" className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Partner logos */}
            <div className="d-container relative pb-4 pt-10 sm:pt-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
                    <p className="shrink-0 text-sm font-medium text-[#525252] md:w-48">Institutions Teaching With Us</p>
                    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                        <ul className="animate-marquee flex w-max items-center gap-16">
                            {[...partners, ...partners].map((p, i) => (
                                <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length ? "true" : undefined} className="relative h-12 w-32 shrink-0">
                                    <Image src={p.logo} alt={i >= partners.length ? "" : p.name} fill sizes="128px" className="object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
