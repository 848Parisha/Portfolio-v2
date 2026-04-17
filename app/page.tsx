import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';
import { Hero } from '@/components/hero';
import { WorkSection } from '@/components/work-section';
import { getCaseStudyPreviews } from '@/lib/case-studies';

export default async function HomePage() {
  const studies = await getCaseStudyPreviews();

  return (
    <>
      <Hero />
      <WorkSection studies={studies} />
      <AboutSection />
      <ContactSection />
    </>
  );
}