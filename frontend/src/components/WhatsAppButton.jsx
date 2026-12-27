import { SITE_CONFIG } from '@/data/portalData';
import { WhatsAppIcon } from './SocialIcons';

export default function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with DedaHub on WhatsApp (${SITE_CONFIG.contactPhoneDisplay})`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#1B7A43] hover:bg-[#145F33] text-white px-4 py-3 text-sm font-bold border-2 border-white shadow-lg transition-colors"
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp {SITE_CONFIG.contactPhoneDisplay}</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
