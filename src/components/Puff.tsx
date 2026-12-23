import Image from "next/image";
import { img } from "@/lib/content";

type Props = {
  className: string;
  rotate: number;
  /** Parallax speed: negative drifts up faster than scroll, positive lags */
  speed?: number;
};

/** Loose decorative puff. Hidden on small screens, like `.dff-decor` in the design. */
export default function Puff({ className, rotate, speed = -0.3 }: Props) {
  return (
    <div
      aria-hidden
      data-puff
      data-speed={speed}
      className={`pointer-events-none absolute hidden md:block ${className}`}
    >
      <div data-puff-float style={{ rotate: `${rotate}deg` }}>
        <Image src={img.puff} alt="" width={578} height={432} className="h-auto w-full" />
      </div>
    </div>
  );
}
