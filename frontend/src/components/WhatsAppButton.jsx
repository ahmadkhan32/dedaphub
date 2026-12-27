import { WhatsAppIcon } from './SocialIcons';
export default function WhatsAppButton({ settings }) {
  return (
    <a
      href={settings.whatsapp}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="chat"
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
