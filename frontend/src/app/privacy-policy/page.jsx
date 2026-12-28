import { buildMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/portalData';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy for DedaHub Education Consultancy portal.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="dh-container py-12 max-w-3xl">
      <h1 className="text-3xl font-extrabold text-[#222E68] mb-6">Privacy Policy</h1>
      <div className="bg-white border border-[#DFE3EC] rounded-lg p-6 space-y-4 text-sm leading-relaxed text-[#22283A]">
        <p>
          DedaHub Education Consultancy ({SITE_CONFIG.siteUrl}) collects contact and academic preference data
          strictly when voluntarily submitted via our enquiry or application forms for the sole purpose of
          providing Malaysia study-abroad counselling.
        </p>
        <p>
          If you use the WhatsApp option, opening the draft shares the text with WhatsApp. Review it before
          opening the link and send it only when you are ready. Leave out sensitive information.
        </p>
        <p>Optional website analytics, when configured and accepted, measure page visits, study tool usage and enquiry conversions without including form contents. You can change your analytics choice in the footer.</p>
        <p>
          We do not sell student contact records to third parties. To request data updates or deletion,
          contact us at <strong>{SITE_CONFIG.contactPhoneDisplay}</strong> or{' '}
          <strong>{SITE_CONFIG.email}</strong>.
        </p>
      </div>
    </div>
  );
}
