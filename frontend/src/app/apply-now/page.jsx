import { buildMetadata } from '@/lib/seo';
import AdmissionForm from '@/components/AdmissionForm';

export const metadata = buildMetadata({
  title: 'Apply Now / Free Counselling',
  description: 'Submit your Foundation, Diploma, Bachelor’s (BS), Master’s, or PhD application enquiry for Malaysian public and private universities.',
  path: '/apply-now'
});

export default function ApplyNowPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Apply Now / Free Counselling</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Complete this form to receive a tailored shortlist and university-wise fee estimate (International or Malaysian).</p>
        </div>
      </section>
      <div className="dh-container py-12 max-w-3xl">
        <AdmissionForm defaultType="application" />
      </div>
    </div>
  );
}
