import { SITE_CONFIG } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';
import AdmissionForm from '@/components/AdmissionForm';

export const metadata = buildMetadata({
  title: 'Contact DedaHub',
  description: `Contact DedaHub Education Consultancy on WhatsApp or phone (${SITE_CONFIG.contactPhoneDisplay}) for Malaysia university admissions.`,
  path: '/contact'
});

export default function ContactPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Contact DedaHub</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Speak directly with our counselling team for shortlisting, fee quotes, and EMGS student visa support.</p>
        </div>
      </section>
      <div className="dh-container py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#DFE3EC] rounded-lg p-6 space-y-4 text-sm">
            <div>
              <span className="block text-xs font-bold uppercase text-[#B08A35]">Phone &amp; WhatsApp</span>
              <a href={SITE_CONFIG.contactPhoneHref} className="text-lg font-extrabold text-[#222E68] hover:underline">
                {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-[#B08A35]">Email</span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#222E68] hover:underline">
                {SITE_CONFIG.email}
              </a>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-[#B08A35]">Domain</span>
              <a href={SITE_CONFIG.siteUrl} className="font-semibold text-[#222E68] hover:underline">
                www.dedaphub.com
              </a>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-[#B08A35]">GitHub</span>
              <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#222E68] hover:underline break-all">
                {SITE_CONFIG.githubUrl}
              </a>
            </div>
            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">
              Chat on WhatsApp Now
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <AdmissionForm defaultType="counselling" />
        </div>
      </div>
    </div>
  );
}
