import Image from "next/image";

import { AppDownload } from "@/components/sections/AppDownload";
import { CollectibleStrip } from "@/components/sections/CollectibleStrip";
import { FeatureBanner } from "@/components/sections/FeatureBanner";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { ImageStrip } from "@/components/sections/ImageStrip";
import { StepPanels } from "@/components/sections/StepPanels";
import { WorldRail } from "@/components/sections/WorldRail";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroSlides } from "@/data/hero-slides";
import { worldCards } from "@/data/worlds";
import {
  campaigns,
  claimSteps,
  collectBanner,
  collectibleCards,
  hero,
  whatIsHitBox,
  whatIsHitBoxFeatures,
  whyCollect,
} from "@/data/home";

/** The campaign key art, plus one world poster, as the full-bleed image strip. */
const stripImages = [
  ...campaigns.flatMap((campaign) => (campaign.image ? [campaign.image] : [])),
  worldCards[0].image,
];

export default function HomePage() {
  return (
    <div className="home-design">
      {/* The landing design shows one featured hero, not a rotation. The other
          slides stay in data, ready to bring back by passing all of them. */}
      <HeroCarousel slides={heroSlides.slice(0, 1)} />

      <WorldRail
        title=""
        highlight="World"
        body="Build collectibles around albums, tours, events and product launches — with creative control over every experience."
        link={{ label: "Start Artist Inquiry", href: "/work-with-hitbox/artist-inquiry" }}
        secondaryLink={{ label: hero.textLink.label, href: hero.textLink.href }}
        tiles={worldCards}
      />

      {/* --------------------------------------------------------- What is HitBox */}
      <Section tone="paper" className="sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-[0_30px_60px_-30px_rgba(10,18,48,0.5)] lg:aspect-[5/4]">
            <Image
              src={whatIsHitBox.image.src}
              alt={whatIsHitBox.image.alt}
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover object-[60%_center]"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="Overview"
              title="What is"
              highlight="HitBox?"
              body={whatIsHitBox.body}
              tone="onPaper"
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/how-it-works" variant="dark">
                Learn How It Works
              </Button>

              <Button href={hero.textLink.href} variant="darkOutline" className="group">
                {hero.textLink.label}
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        <FeatureGrid
          features={whatIsHitBoxFeatures}
          tone="onPaper"
          featured={3}
          className="mt-12 sm:mt-16"
        />
      </Section>

      {/* ------------------------------------------------------ How it works */}
      <div className="bg-[#05081c]">
        <FeatureBanner banner={collectBanner} flush />
      </div>
      <Section tone="night" className="sm:py-24">
        <SectionHeading
          title="How it"
          highlight="works"
          body="Claiming a HitBox collectible only takes a few simple steps."
          tone="onNight"
        />

        <StepPanels steps={claimSteps} tone="light" className="mt-10 sm:mt-12" />

        <Button href="/how-it-works" className="mt-10">
          See How It Works
        </Button>
      </Section>

      {/* ----------------------------------------------------------- Key art strip */}
      <ImageStrip label="Campaigns" images={stripImages} />

      {/* ------------------------------------------------------------ Why collect */}
      <Section tone="paper" className="sm:py-24">
        {/* The design keeps this block to a narrow, centred column. */}
        <div className="lg:mx-auto lg:max-w-4xl">
          <SectionHeading
            title="Why collect"
            highlight="with HitBox?"
            breakHighlight
            body="HitBox expands the collecting experience by combining physical collectibles with digital experiences that continue long after the collectible has been received."
            tone="onPaper"
          />
          <FeatureGrid
            features={whyCollect}
            tone="dark"
            columns={2}
            className="mt-10 sm:mt-12"
          />
          <div className="mt-10 flex justify-center">
            <Button href="/for-collectors" variant="pale" size="sm">
              Explore For Collectors
              <span aria-hidden>↗</span>
            </Button>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- Collect. Trade. Own. */}
      <CollectibleStrip cards={collectibleCards} />

      <AppDownload />
    </div>
  );
}
