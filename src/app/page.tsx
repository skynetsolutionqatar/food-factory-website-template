import Header from "@/components/Header";
import Puff from "@/components/Puff";
import StoryMotion from "@/components/StoryMotion";
import { Finale, Flavours, Footer, Prologue, StoryChapter } from "@/components/Sections";
import { packs } from "@/lib/content";

export default function Home() {
  return (
    <StoryMotion>
      <Header />
      <main>
        <Prologue />

        <StoryChapter
          id="ch1"
          className="bg-mist text-ink"
          eyebrow="Chapter 01 · The idea"
          eyebrowClass="text-brand-red"
          year="01"
          yearClass="[--stroke:var(--color-ink)]"
          title={["It starts with", "a simple idea"]}
          fan={{ left: packs.blazePuffs, center: packs.superPuffs, right: packs.chefPuffs, bowl: true }}
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px] text-body">
            Snacks should be fun, full of flavour and easy to share. That is the idea behind
            everything we make at Purefield Food Factory.
          </p>
        </StoryChapter>

        <StoryChapter
          id="ch2"
          className="bg-ketchup text-white"
          eyebrow="Chapter 02 · The crunch"
          eyebrowClass="text-cheese"
          year="02"
          yearClass="[--stroke:var(--color-white)]"
          title={["Then comes", "the crunch"]}
          fan={{ left: packs.superPuffs, center: packs.chefPuffs, right: packs.blazePuffs, bowl: true }}
          reverse
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px]">
            Light, golden and packed with flavour. It is the part everyone waits for, from the first
            puff to the last.
          </p>
          <p data-reveal lang="ar" dir="rtl" className="m-0 text-left font-arabic text-[22px] font-extrabold sm:text-[26px]">
            ثم تأتي القرمشة
          </p>
        </StoryChapter>

        <StoryChapter
          id="ch3"
          className="bg-brand-red text-white"
          eyebrow="Chapter 03 · The factory"
          eyebrowClass="text-cheese"
          year="03"
          yearClass="[--stroke:var(--color-white)]"
          title={["Made with care,", "pack after pack"]}
          fan={{ left: packs.chefPuffs, center: packs.blazePuffs, right: packs.superPuffs, bowl: true }}
          decor={<Puff variant={1} className="right-[2%] top-[50px] w-[140px]" rotate={40} speed={-0.6} />}
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px]">
            Every pack leaves our factory with the same promise:
          </p>
          <blockquote
            data-reveal
            className="m-0 rounded-quote border-2 border-ink bg-white px-5 py-5 font-display text-[20px] font-medium sm:px-7 sm:py-6 sm:text-[26px] uppercase leading-[1.25] text-ink"
          >
            &ldquo;Good snacks, bold flavours, and a crunch worth sharing.&rdquo;
          </blockquote>
        </StoryChapter>

        <Flavours />

        <StoryChapter
          id="roosties"
          className="bg-night text-white"
          eyebrow="Chapter 04 · A new brand"
          eyebrowClass="text-cheese"
          title={["And then", <span key="r" className="text-cheese">came Roosties</span>]}
          titleSize="text-[clamp(48px,13vw,110px)] leading-[0.9] lg:text-[clamp(56px,8vw,110px)]"
          fan={{ left: packs.roosties, center: packs.roosties, right: packs.roosties, glow: true }}
        >
          <p data-reveal className="m-0 max-w-[460px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px] text-[#e6e6e6]">
            Ring snacks for bolder tastes, starting with Savory Roasted Chicken.
          </p>
          <a
            data-reveal
            id="roosties-range"
            href="#roosties-range"
            className="btn self-start border-cheese bg-cheese text-ink hover:bg-cheese-light"
          >
            Discover Roosties
          </a>
        </StoryChapter>

        <Finale />
      </main>
      <Footer />
    </StoryMotion>
  );
}
