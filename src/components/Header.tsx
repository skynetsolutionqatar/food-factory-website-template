import Image from "next/image";
import HeaderScrollState from "@/components/HeaderScrollState";
import { img } from "@/lib/content";

/*
 * Desktop (lg+): once scrolled, the bar compresses into a centred rounded pill —
 * narrower max-width (logo and CTA move closer), smaller logo, and a dark
 * translucent background with a soft border. All driven by `data-scrolled`.
 */
const ease = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Header() {
  return (
    <header data-header data-scrolled="false" className="group fixed inset-x-0 top-0 z-50 text-white">
      <HeaderScrollState />
      <div
        className={`mx-auto transition-[max-width,padding,margin] ${ease} lg:max-w-[1240px] lg:group-data-[scrolled=true]:mt-3 lg:group-data-[scrolled=true]:max-w-[760px] lg:group-data-[scrolled=true]:px-3`}
      >
        <div
          className={`flex items-center justify-between gap-3 border border-transparent px-4 py-3 transition-[background-color,border-color,border-radius,padding,box-shadow] ${ease} sm:gap-5 sm:px-6 sm:py-3.5 max-lg:group-data-[scrolled=true]:bg-night/90 max-lg:group-data-[scrolled=true]:backdrop-blur-md lg:rounded-none lg:group-data-[scrolled=true]:rounded-full lg:group-data-[scrolled=true]:border-white/10 lg:group-data-[scrolled=true]:bg-night/80 lg:group-data-[scrolled=true]:py-2 lg:group-data-[scrolled=true]:pl-6 lg:group-data-[scrolled=true]:pr-2 lg:group-data-[scrolled=true]:shadow-[0_12px_32px_rgba(0,0,0,0.35)] lg:group-data-[scrolled=true]:backdrop-blur-md`}
        >
          <a href="#top" aria-label="Purefield Food Factory home" className="min-w-0 shrink">
            <Image
              src={img.logo}
              alt="Purefield Food Factory"
              width={1200}
              height={284}
              priority
              className={`block h-8 w-auto max-w-full object-contain object-left transition-[height] ${ease} sm:h-11 lg:group-data-[scrolled=true]:h-9`}
            />
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <a href="#ar" lang="ar" className="px-1.5 py-2.5 font-arabic text-base font-extrabold text-cheese no-underline">
              عربي
            </a>
            <a
              href="#ch5"
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border-2 border-brand-red bg-brand-red px-4 sm:px-5 text-[13px] font-bold uppercase tracking-[0.04em] text-white no-underline transition-colors hover:border-brand-red-dark hover:bg-brand-red-dark"
            >
              Find a store
            </a>
          </div>
        </div>
      </div>
      {/* Story progress */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] w-full">
        <div data-progress className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand-red via-hot-cheese to-cheese" />
      </div>
    </header>
  );
}
