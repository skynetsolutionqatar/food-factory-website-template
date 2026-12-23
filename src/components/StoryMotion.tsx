"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * All scroll choreography for the v2 story homepage.
 * Sections stay server components and mark their moving parts with data-* attributes.
 */
export default function StoryMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------- Header: progress bar + active chapter ---------- */
        gsap.to(q("[data-progress]"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
        });

        q<HTMLAnchorElement>("[data-chapter-link]").forEach((link) => {
          const section = document.getElementById(link.dataset.chapterLink!);
          if (!section) return;
          ScrollTrigger.create({
            trigger: section,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => (link.dataset.active = String(self.isActive)),
          });
        });

        /* ---------- Prologue intro (on load) ---------- */
        const prologue = q("[data-prologue]")[0];
        const heroFan = prologue.querySelector("[data-fan-group]")!;
        const intro = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.2 } });
        intro
          .fromTo(prologue.querySelectorAll("[data-intro]")[0], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 })
          .from(prologue.querySelectorAll("[data-line]"), { yPercent: 110, stagger: 0.12 }, "<0.1")
          .fromTo(prologue.querySelectorAll("[data-intro]")[1], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 }, "<0.4")
          .from(heroFan.querySelector('[data-fan="center"]'), { y: 260, autoAlpha: 0, duration: 1.4 }, "<0.1")
          .from(heroFan.querySelector('[data-fan="left"]'), { x: 160, y: 200, rotation: 12, autoAlpha: 0, duration: 1.4 }, "<0.12")
          .from(heroFan.querySelector('[data-fan="right"]'), { x: -160, y: 200, rotation: -12, autoAlpha: 0, duration: 1.4 }, "<")
          .from(heroFan.querySelector("[data-bowl]"), { scale: 0, rotation: -25, ease: "back.out(1.8)", duration: 0.9 }, "<0.5")
          .from(prologue.querySelectorAll("[data-puff]"), { scale: 0, autoAlpha: 0, stagger: 0.08, ease: "back.out(2)", duration: 0.8 }, "<")
          .fromTo(prologue.querySelectorAll("[data-intro]")[2], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "<0.2");

        gsap.fromTo(
          q("[data-scroll-cue]"),
          { scaleY: 0, transformOrigin: "top" },
          { scaleY: 1, duration: 1, repeat: -1, ease: "power2.inOut", yoyo: true }
        );

        // Hero packs spread and lift as the prologue scrolls away
        const heroOut = gsap.timeline({
          scrollTrigger: { trigger: prologue, start: "top top", end: "bottom top", scrub: true },
        });
        heroOut
          .to(heroFan.querySelector('[data-fan="left"]'), { x: -120, rotation: -14, y: -40, ease: "none" }, 0)
          .to(heroFan.querySelector('[data-fan="right"]'), { x: 120, rotation: 14, y: -40, ease: "none" }, 0)
          .to(heroFan.querySelector('[data-fan="center"]'), { y: -90, scale: 1.06, ease: "none" }, 0)
          .to(heroFan.querySelector("[data-bowl]"), { y: -140, rotation: 12, ease: "none" }, 0)
          .to(prologue.querySelector("h1"), { yPercent: 30, autoAlpha: 0.2, ease: "none" }, 0);

        /* ---------- Loose puffs: idle float + scroll parallax ---------- */
        q<HTMLElement>("[data-puff]").forEach((puff, i) => {
          const speed = parseFloat(puff.dataset.speed ?? "-0.3");
          gsap.to(puff.querySelector("[data-puff-float]"), {
            y: gsap.utils.random(-18, 18),
            rotation: gsap.utils.random(-14, 14),
            duration: gsap.utils.random(2.4, 3.6),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.2,
          });
          gsap.to(puff, {
            y: () => speed * window.innerHeight * 0.6,
            ease: "none",
            scrollTrigger: {
              trigger: puff.closest("section"),
              // The prologue is already on screen at load, so start its parallax at
              // scroll 0 — otherwise its puffs begin half-shifted above the hero.
              start: puff.closest("[data-prologue]") ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });

        /* ---------- Story chapters ---------- */
        q<HTMLElement>("[data-chapter]").forEach((chapter) => {
          const lines = chapter.querySelectorAll("[data-line]");
          const reveals = chapter.querySelectorAll("[data-reveal]");
          const year = chapter.querySelector("[data-year]");
          const fan = chapter.querySelector("[data-fan-group]");

          const tl = gsap.timeline({
            scrollTrigger: { trigger: chapter, start: "top 70%", toggleActions: "play none none reverse" },
            defaults: { ease: "expo.out", duration: 1.1 },
          });
          if (reveals[0]) tl.fromTo(reveals[0], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 });
          tl.from(lines, { yPercent: 110, stagger: 0.1 }, "<0.1");
          if (reveals.length > 1)
            tl.fromTo(
              Array.from(reveals).slice(1),
              { autoAlpha: 0, y: 30 },
              { autoAlpha: 1, y: 0, stagger: 0.1 },
              "<0.25"
            );

          // Outlined year: scrubbed drift + fade in
          if (year) {
            gsap.fromTo(
              year,
              { xPercent: -6, autoAlpha: 0.15, scale: 0.9, transformOrigin: "left bottom" },
              {
                xPercent: 0,
                autoAlpha: 1,
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: chapter, start: "top 85%", end: "center center", scrub: 0.6 },
              }
            );
          }

          // Packs: start stacked behind the centre pack, fan out as you scroll in
          if (fan) {
            const fanTl = gsap.timeline({
              scrollTrigger: { trigger: fan, start: "top 95%", end: "bottom 80%", scrub: 0.8 },
            });
            fanTl
              .from(fan.querySelector('[data-fan="center"]'), { y: 180, rotation: -6, ease: "power2.out" }, 0)
              .from(fan.querySelector('[data-fan="left"]'), { x: 110, y: 220, rotation: 12, ease: "power2.out" }, 0)
              .from(fan.querySelector('[data-fan="right"]'), { x: -110, y: 220, rotation: -12, ease: "power2.out" }, 0);
            const bowl = fan.querySelector("[data-bowl]");
            if (bowl) fanTl.from(bowl, { scale: 0.2, rotation: -30, y: 80, ease: "back.out(1.6)" }, 0.35);
          }

          // Retailer tiles in the finale
          const tiles = chapter.querySelectorAll("[data-tile]");
          if (tiles.length) {
            gsap.from(tiles, {
              y: 40,
              autoAlpha: 0,
              rotation: () => gsap.utils.random(-4, 4),
              stagger: 0.08,
              ease: "back.out(1.6)",
              duration: 0.8,
              scrollTrigger: { trigger: tiles[0], start: "top 85%", toggleActions: "play none none reverse" },
            });
          }
        });

        /* ---------- Chapter 04: flavours ---------- */
        const flav = q("[data-flavours]")[0];
        if (flav) {
          gsap.to(flav.querySelector("[data-sunburst]"), { rotation: 360, duration: 90, repeat: -1, ease: "none" });

          const tl = gsap.timeline({
            scrollTrigger: { trigger: flav, start: "top 70%", toggleActions: "play none none reverse" },
            defaults: { ease: "expo.out", duration: 1.1 },
          });
          const reveals = flav.querySelectorAll("[data-reveal]");
          tl.fromTo(reveals[0], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 })
            .from(flav.querySelectorAll("[data-line]"), { yPercent: 110, stagger: 0.1 }, "<0.1")
            .fromTo(reveals[1], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0 }, "<0.3");

          gsap.from(flav.querySelectorAll("[data-flavour]"), {
            y: 220,
            rotation: (i: number) => (i % 2 ? 14 : -14),
            autoAlpha: 0,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: flav.querySelector("ul"), start: "top 95%", end: "top 45%", scrub: 0.8 },
          });
        }
      });

      // Reduced motion: make sure nothing stays hidden
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-reveal], [data-intro]"), { autoAlpha: 1 });
      });

      // Recalculate once fonts and images settle
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
