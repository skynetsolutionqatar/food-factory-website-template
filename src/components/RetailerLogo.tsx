import type { ReactNode } from "react";
import type { Retailer } from "@/lib/content";

const marks: Record<Retailer["id"], ReactNode> = {
  "daily-basket": (
    <>
      <path d="M13 21 20 8M35 21 28 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M5 19h38a2 2 0 0 1 2 2.5l-4 17a4 4 0 0 1-4 3H11a4 4 0 0 1-4-3l-4-17A2 2 0 0 1 5 19Z" fill="currentColor" />
      <path d="M17 27v8M24 27v8M31 27v8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  "green-cart": (
    <>
      <circle cx="24" cy="24" r="21" fill="currentColor" />
      <path d="M13 33C12 19 21 13 36 13c0 14-7 22-19 20" fill="#fff" />
      <path d="M12 38c3-8 8-13 16-17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  "corner-stop": (
    <>
      <path d="M8 6h32l5 13H3Z" fill="currentColor" />
      <path d="M7 23h34v17a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" fill="currentColor" />
      <path d="M13 28h10v14H13ZM28 28h8v7h-8Z" fill="#fff" />
    </>
  ),
  "star-mart": (
    <>
      <rect x="3" y="3" width="42" height="42" rx="10" fill="currentColor" />
      <path d="m24 10 4.2 8.9 9.8 1.3-7.200 6.800 1.800 9.700L24 32l-8.600 4.700 1.800-9.700-7.200-6.800 9.800-1.300Z" fill="#fff" />
    </>
  ),
};

/** Sample retailer logo: mark + wordmark. Swap for real, licensed logos per client. */
export default function RetailerLogo({ retailer }: { retailer: Retailer }) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-3">
      <svg viewBox="0 0 48 48" aria-hidden className={`size-8 shrink-0 sm:size-11 ${retailer.color}`}>
        {marks[retailer.id]}
      </svg>
      <span className="text-left font-display text-[17px] font-bold uppercase leading-[1.05] text-ink sm:text-[22px]">
        {retailer.name[0]}
        <br />
        {retailer.name[1]}
      </span>
    </span>
  );
}
