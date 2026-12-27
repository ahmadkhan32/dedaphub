import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms & Fee Disclaimer',
  description: 'Terms of use and fee verification disclaimer for DedaHub.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="dh-container py-12 max-w-3xl">
      <h1 className="text-3xl font-extrabold text-[#222E68] mb-6">Terms &amp; Fee Disclaimer</h1>
      <div className="bg-white border border-[#DFE3EC] rounded-lg p-6 space-y-4 text-sm leading-relaxed text-[#22283A]">
        <p>
          All university tuition figures shown on DedaHub are drawn from published schedules by programme,
          academic year and student category. Universities and EMGS may revise tuition, tax (SST), and
          processing fees without notice.
        </p>
        <p>
          Always rely on the official written offer letter issued by the respective Malaysian university
          bursary before making any financial transfer.
        </p>
      </div>
    </div>
  );
}
