import { FaqSection } from '../components/home/FaqSection';
import { Hero } from '../components/home/Hero';
import { HowItWorks } from '../components/home/HowItWorks';
import { ProblemsSection } from '../components/home/ProblemsSection';
import { ReportSection } from '../components/home/ReportSection';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('Report a side effect');

  return (
    <>
      <Hero />
      <ProblemsSection />
      <HowItWorks />
      <ReportSection />
      <FaqSection />
    </>
  );
}
