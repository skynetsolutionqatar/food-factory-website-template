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
          eyebrow="Chapter 01 · The start"
          eyebrowClass="text-brand-red"
          year="2015"
          yearClass="[--stroke:var(--color-ink)]"
          title={["It started with", "a small factory"]}
          fan={{ left: packs.blazePuffs, center: packs.superPuffs, right: packs.chefPuffs, bowl: true }}
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px] text-body">
            Purefield Food Factory was established in 2015, outside Qatar. From the start, there was one
            market we were making snacks for.
          </p>
        </StoryChapter>

        <StoryChapter
          id="ch2"
          className="bg-ketchup text-white"
          eyebrow="Chapter 02 · Coming home"
          eyebrowClass="text-cheese"
          year="2017"
          yearClass="[--stroke:var(--color-white)]"
          title={["Then we moved", "to Qatar"]}
          fan={{ left: packs.superPuffs, center: packs.chefPuffs, right: packs.blazePuffs, bowl: true }}
          reverse
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px]">
            In 2017, after the Gulf crisis, the factory moved to Qatar, the market it was always meant
            for.
          </p>
          <p data-reveal lang="ar" dir="rtl" className="m-0 text-left font-arabic text-[22px] font-extrabold sm:text-[26px]">
            عدنا إلى قطر
          </p>
        </StoryChapter>

        <StoryChapter
          id="ch3"
          className="bg-brand-red text-white"
          eyebrow="Chapter 03 · The factory"
          eyebrowClass="text-cheese"
          year="2018"
          yearClass="[--stroke:var(--color-white)]"
          title={["The factory", "reopened"]}
          fan={{ left: packs.chefPuffs, center: packs.blazePuffs, right: packs.superPuffs, bowl: true }}
          decor={<Puff variant={1} className="right-[2%] top-[50px] w-[140px]" rotate={40} speed={-0.6} />}
        >
          <p data-reveal className="m-0 max-w-[480px] text-[17px] leading-[28px] sm:text-[19px] sm:leading-[30px]">
            In 2018 we re-opened in Qatar, with a promise we still keep:
          </p>
          <blockquote
            data-reveal
            className="m-0 rounded-quote border-2 border-ink bg-white px-5 py-5 font-display text-[20px] font-medium sm:px-7 sm:py-6 sm:text-[26px] uppercase leading-[1.25] text-ink"
          >
            &ldquo;Quality products for our customers, and self-sufficiency for Qatar.&rdquo;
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
