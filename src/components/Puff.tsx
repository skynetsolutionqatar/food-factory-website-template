import Image from "next/image";
import { img } from "@/lib/content";

type Props = {
  variant?: 1 | 2;
  className: string;
  rotate: number;
  /** Parallax speed: negative drifts up faster than scroll, positive lags */
  speed?: number;
};

/** Loose decorative puff. Hidden on small screens, like `.dff-decor` in the design. */
export default function Puff({ variant = 1, className, rotate, speed = -0.3 }: Props) {
  const src = variant === 1 ? img.puff1 : img.puff2;
  const [w, h] = variant === 1 ? [669, 373] : [578, 432];
  return (
    <div
      aria-hidden
      data-puff
      data-speed={speed}
      className={`pointer-events-none absolute hidden md:block ${className}`}
    >
      <div data-puff-float style={{ rotate: `${rotate}deg` }}>
        <Image src={src} alt="" width={w} height={h} className="h-auto w-full" />
      </div>
    </div>
  );
}
