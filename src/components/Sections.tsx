import Image from "next/image";
import type { ReactNode } from "react";
import PackFan from "@/components/PackFan";
import Puff from "@/components/Puff";
import { chapters, flavours, img, packs, type Pack } from "@/lib/content";

/** A headline line that slides up from behind a mask. */
function Line({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <span data-line className={`block ${className}`}>
        {children}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Prologue                                                            */
/* ------------------------------------------------------------------ */
export function Prologue() {
  return (
    <section id="top" data-prologue className="relative overflow-hidden bg-night pt-[76px] text-white">
      <Puff variant={1} className="left-[4%] top-[140px] w-[130px]" rotate={-24} speed={-0.5} />
      <Puff variant={2} className="right-[6%] top-[120px] w-[110px]" rotate={32} speed={-0.8} />
      <Puff variant={1} className="right-[3%] top-[max(300px,calc(100svh-260px))] w-[150px]" rotate={160} speed={-0.35} />
      <Puff variant={2} className="left-[6%] top-[max(340px,calc(100svh-190px))] w-[100px]" rotate={-80} speed={-0.6} />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-5 pb-14 pt-12 text-center sm:gap-5 sm:px-6 sm:pb-[72px] sm:pt-24">
        <span data-intro className="eyebrow text-cheese">Prologue · Made in Qatar</span>
        <h1 className="m-0 font-display text-[clamp(48px,13vw,132px)] font-bold uppercase leading-[0.92] lg:text-[clamp(56px,9vw,132px)]">
          <Line>Every crunch</Line>
          <Line className="text-brand-red">has a story</Line>
        </h1>
        <p data-intro lang="ar" dir="rtl" className="m-0 font-arabic text-[clamp(24px,3vw,36px)] font-extrabold text-cheese">
          لكل قرمشة حكاية
        </p>

        <div data-hero-fan className="mt-4 w-full sm:mt-6">
          <PackFan left={packs.chefPuffs} center={packs.superPuffs} right={packs.blazePuffs} bowl size="hero" priority />
        </div>

        <a
          href="#ch1"
          data-intro
          className="group inline-flex flex-col items-center gap-2 p-3 text-sm font-bold uppercase tracking-[0.14em] text-white no-underline"
        >
          Scroll to begin
          <span data-scroll-cue aria-hidden className="block h-8 w-[2px] origin-top bg-cheese" />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chapters 01–03 and Roosties                                        */
/* ------------------------------------------------------------------ */
type ChapterProps = {
  id: string;
  className: string;
  eyebrow: string;
  eyebrowClass: string;
  year?: string;
  yearClass?: string;
  title: [ReactNode, ReactNode];
  titleSize?: string;
  children: ReactNode;
  fan: { left: Pack; center: Pack; right: Pack; bowl?: boolean; glow?: boolean };
  reverse?: boolean;
  decor?: ReactNode;
};

export function StoryChapter({
  id,
  className,
  eyebrow,
  eyebrowClass,
  year,
  yearClass = "[--stroke:var(--color-ink)]",
  title,
  titleSize = "text-[clamp(34px,9vw,60px)] leading-none lg:text-[clamp(36px,4.5vw,60px)]",
  children,
  fan,
  reverse = false,
  decor,
}: ChapterProps) {
  return (
    <section id={id} data-chapter className={`relative overflow-hidden ${className}`}>
      {decor}
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-6 px-5 py-16 sm:gap-10 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-28">
        <div className={`flex flex-col gap-4 sm:gap-5 ${reverse ? "lg:order-2" : ""}`}>
          <span data-reveal className={`eyebrow ${eyebrowClass}`}>
            {eyebrow}
          </span>
          {year && (
            <div aria-hidden data-year className={`year-outline ${yearClass}`}>
              {year}
            </div>
          )}
          <h2 className={`m-0 font-display font-bold uppercase ${titleSize}`}>
            <Line>{title[0]}</Line>
            <Line>{title[1]}</Line>
          </h2>
          {children}
        </div>
        <div className={reverse ? "lg:order-1" : ""}>
          <PackFan {...fan} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chapter 04 · The flavours                                           */
/* ------------------------------------------------------------------ */
export function Flavours() {
  return (
    <section id="ch4" data-flavours className="relative overflow-hidden bg-cheese text-ink">
      {/* Oversized rotating sunburst, centred low like the design's 50% 70% origin */}
      <div
        aria-hidden
        data-sunburst
        className="sunburst pointer-events-none absolute left-1/2 top-[70%] aspect-square w-[260vmax] -translate-x-1/2 -translate-y-1/2"
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-10 px-5 py-16 text-center sm:gap-12 sm:px-6 sm:py-20 lg:py-28">
        <div className="flex flex-col items-center gap-3.5">
          <span data-reveal className="eyebrow text-ink">
            Chapter 04 · The flavours
          </span>
          <h2 className="m-0 font-display text-[clamp(44px,6vw,84px)] font-bold uppercase leading-[0.95]">
            <Line>Meet the</Line>
            <Line className="text-brand-red">Puffs family</Line>
          </h2>
          <p data-reveal lang="ar" dir="rtl" className="m-0 font-arabic text-[24px] font-extrabold sm:text-[28px]">
            عائلة البفك
          </p>
        </div>

        <ul className="m-0 flex w-full max-w-[960px] list-none flex-wrap items-start justify-center gap-x-4 gap-y-10 p-0 sm:gap-x-6">
          {flavours.map((f) => (
            <li key={f.id} data-flavour className="w-[calc(50%-0.5rem)] md:w-[calc((100%-3rem)/3)]">
              <a
                href={`#${f.id}`}
                id={f.id}
                className="group flex flex-col items-center gap-3.5 text-ink no-underline"
              >
                <span data-flavour-pack className="block" style={{ rotate: `${f.tilt}deg` }}>
                  <Image
                    src={f.pack.src}
                    alt={f.pack.alt}
                    width={864}
                    height={1152}
                    className="h-auto w-[clamp(118px,34vw,200px)] lg:w-[clamp(130px,16vw,200px)] drop-shadow-[0_18px_20px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:scale-105"
                  />
                </span>
                <strong className={`border-b-[5px] font-display text-[22px] uppercase sm:text-[26px] ${f.bar}`}>{f.name}</strong>
                <span className="text-balance text-sm sm:text-[15px]">{f.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chapter 05 · Your turn                                              */
/* ------------------------------------------------------------------ */
export function Finale() {
  return (
    <section id="ch5" data-chapter className="relative overflow-hidden bg-white text-ink">
      <Puff variant={2} className="left-[3%] top-[70px] w-[120px]" rotate={-20} speed={-0.5} />
      <Puff variant={1} className="right-[4%] top-[120px] w-[130px]" rotate={60} speed={-0.8} />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-8 px-5 py-16 text-center sm:gap-10 sm:px-6 sm:py-20 lg:py-28">
        <span data-reveal className="eyebrow text-brand-red">
          Chapter 05 · Your turn
        </span>
        <h2 className="m-0 font-display text-[clamp(48px,7vw,100px)] font-bold uppercase leading-[0.92]">
          <Line>The next chapter</Line>
          <Line className="text-brand-red">is yours</Line>
        </h2>
        <p data-reveal lang="ar" dir="rtl" className="m-0 font-arabic text-[24px] font-extrabold sm:text-[28px]">
          الفصل القادم لك
        </p>

        <ul id="stores" className="m-0 grid w-full list-none grid-cols-2 gap-3 p-0 sm:gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <li
              key={i}
              data-tile
              className="flex min-h-20 items-center justify-center rounded-card border-2 border-ink px-2 text-xs font-bold text-muted sm:min-h-24 sm:text-base"
            >
              [RETAILER LOGO]
            </li>
          ))}
        </ul>

        <div data-reveal className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3.5">
          <a href="#stores" className="btn btn-red">Find a store</a>
          <a href="#wholesale" className="btn btn-white">Wholesale enquiries</a>
          <a href="#instagram" className="btn btn-cheese">Share your crunch [@HANDLE]</a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer id="contact" className="bg-night text-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-10 px-5 pb-8 pt-14 sm:px-6 sm:pt-16 lg:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
          <Image src={img.logo} alt="Purefield Food Factory" width={1200} height={284} className="h-[50px] w-auto self-start" />
          <p className="m-0 text-[15px] leading-6 text-[#d6d6d6]">Every crunch has a story. Made in Qatar.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-[15px]">
          <strong className="font-display text-lg uppercase text-cheese">The story</strong>
          {chapters.slice(0, 4).map((c) => (
            <a key={c.id} href={`#${c.id}`} className="text-white hover:text-cheese">
              {c.num} {c.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-2.5 text-[15px]">
          <strong className="font-display text-lg uppercase text-cheese">Contact</strong>
          <span>[ADDRESS, QATAR]</span>
          <span>[PHONE]</span>
          <span>[EMAIL]</span>
        </div>
        <div className="flex flex-col gap-2.5 text-[15px]">
          <strong className="font-display text-lg uppercase text-cheese">Follow</strong>
          <a id="instagram" href="#instagram" className="text-white hover:text-cheese">Instagram</a>
          <a href="#tiktok" className="text-white hover:text-cheese">TikTok</a>
          <a href="#facebook" className="text-white hover:text-cheese">Facebook</a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 py-5 text-sm sm:px-6 text-[#d6d6d6]">
          <span>© 2026 Purefield Food Factory</span>
          <span id="ar" lang="ar" dir="rtl" className="font-arabic">
            مصنع بيورفيلد للمواد الغذائية
          </span>
        </div>
      </div>
    </footer>
  );
}
