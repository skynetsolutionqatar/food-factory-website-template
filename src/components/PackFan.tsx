import Image from "next/image";
import { img, type Pack } from "@/lib/content";

type Props = {
  left: Pack;
  center: Pack;
  right: Pack;
  bowl?: boolean;
  glow?: boolean;
  size?: "hero" | "chapter";
  priority?: boolean;
};

/**
 * Three packs fanned out (−12° / 0° / +12°) with an optional bowl of puffs,
 * as drawn in the v2 story design. GSAP reads the data-fan attributes.
 */
export default function PackFan({
  left,
  center,
  right,
  bowl = false,
  glow = false,
  size = "chapter",
  priority = false,
}: Props) {
  const shadow = glow ? "pack-glow" : "pack-shadow";
  const side =
    size === "hero"
      ? "w-[clamp(104px,28vw,250px)] lg:w-[clamp(120px,20vw,250px)]"
      : "w-[clamp(96px,27vw,190px)] lg:w-[clamp(100px,14vw,190px)]";
  const mid =
    size === "hero"
      ? "w-[clamp(124px,34vw,290px)] lg:w-[clamp(140px,23vw,290px)]"
      : "w-[clamp(116px,32vw,220px)] lg:w-[clamp(110px,16vw,220px)]";
  const shift = "translate-x-6 sm:translate-x-8 lg:translate-x-10";
  const shiftR = "-translate-x-6 sm:-translate-x-8 lg:-translate-x-10";

  return (
    <div
      data-fan-group
      className={`relative flex items-end justify-center pb-6 ${size === "chapter" ? "min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]" : ""}`}
    >
      <div data-fan="left" className={`relative ${shift} translate-y-5 -rotate-12`}>
        <Image src={left.src} alt={left.alt} width={864} height={1152} priority={priority} className={`h-auto ${side} ${shadow}`} />
      </div>
      <div data-fan="center" className="relative z-10">
        <Image src={center.src} alt={center.alt} width={864} height={1152} priority={priority} className={`h-auto ${mid} ${shadow}`} />
      </div>
      <div data-fan="right" className={`relative ${shiftR} translate-y-5 rotate-12`}>
        <Image src={right.src} alt={right.alt} width={864} height={1152} priority={priority} className={`h-auto ${side} ${shadow}`} />
      </div>
      {bowl && (
        <div
          data-bowl
          className={`absolute bottom-0 z-20 ${size === "hero" ? "-right-2 sm:-right-10 w-[clamp(96px,24vw,220px)] lg:w-[clamp(110px,16vw,220px)]" : "right-0 sm:right-[2%] w-[clamp(88px,24vw,170px)] lg:w-[clamp(100px,12vw,170px)]"}`}
        >
          <Image src={img.bowl} alt="" aria-hidden width={578} height={432} className="h-auto w-full drop-shadow-[0_20px_24px_rgba(0,0,0,0.6)]" />
        </div>
      )}
    </div>
  );
}
