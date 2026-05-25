"use client";

import HeroCinematic from "@/components/home/HeroCinematic";
import BrandStatement from "@/components/home/BrandStatement";
import CollectionShowcase from "@/components/home/CollectionShowcase";
import LookbookTeaser from "@/components/home/LookbookTeaser";
import CampaignPreview from "@/components/home/CampaignPreview";
import UnleashCTA from "@/components/home/UnleashCTA";
import InfiniteMarquee from "@/components/shared/InfiniteMarquee";
import SectionDivider from "@/components/shared/SectionDivider";

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <SectionDivider variant="line" />
      <BrandStatement />
      <SectionDivider variant="gradient" />
      <InfiniteMarquee
        text="Bold · Experimental · Rebellious · Creative · Unconventional · Unleash The Monster ·"
        className="text-brand-red"
      />
      <SectionDivider variant="line" />
      <CollectionShowcase />
      <SectionDivider variant="text" />
      <LookbookTeaser />
      <CampaignPreview />
      <UnleashCTA />
    </>
  );
}
