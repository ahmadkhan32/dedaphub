import { FAQS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Find answers about tuition, documents, language requirements and enquiries for study in Malaysia.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">
            Key answers on fees, visas, English tests, and admissions for Malaysian universities.
          </p>
        </div>
      </section>
      <div className="dh-container py-12 max-w-3xl">
        <FaqAccordion items={FAQS} />
      </div>
    </div>
  );
}
