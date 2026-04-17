import { CaseStudyCard } from '@/components/case-study-card';
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';
import type { CaseStudyPreview } from '@/lib/case-studies';

type WorkSectionProps = {
  studies: CaseStudyPreview[];
};

export function WorkSection({ studies }: WorkSectionProps) {
  return (
    <section id="work" className="section-shell">
      <div className="container-grid">
        <MotionReveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Case studies that explain the thinking, not just the output."
            description="Each project is presented with the constraint, the trade-off, and the result. That makes the portfolio easier to evaluate like a product, not a gallery."
          />
        </MotionReveal>

        <MotionStagger className="mt-12 space-y-6" delayChildren={0.1}>
          {studies.map((study, index) => (
            <MotionStaggerItem key={study.slug}>
              <CaseStudyCard study={study} index={index} />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}