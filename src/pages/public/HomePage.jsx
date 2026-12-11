import React from 'react';
import { HeroSection } from '../../components/home/HeroSection';
import { ChristmasSpecialsSection } from '../../components/home/ChristmasSpecialsSection';
import { CategoryShowcaseSection } from '../../components/home/CategoryShowcaseSection';
import { StorySection } from '../../components/home/StorySection';
import { CozyCornerSection } from '../../components/home/CozyCornerSection';
import { GalleryPreviewSection } from '../../components/home/GalleryPreviewSection';
import { ReviewsSection } from '../../components/home/ReviewsSection';
import { VisitTeaserSection } from '../../components/home/VisitTeaserSection';
import { NewsletterSection } from '../../components/home/NewsletterSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ChristmasSpecialsSection />
      <CategoryShowcaseSection />
      <StorySection />
      <CozyCornerSection />
      <GalleryPreviewSection />
      <ReviewsSection />
      <VisitTeaserSection />
      <NewsletterSection />
    </>
  );
}
