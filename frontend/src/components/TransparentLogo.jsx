import Link from 'next/link';
export default function TransparentLogo({ settings, light = false }) {
  return (
    <Link href="/" className="wordmark" aria-label="DedaHub home">
      <img
        src={settings.logo || '/logos/dedaphub' + (light ? '-light' : '') + '.webp'}
        alt="DedaHub Education Consultancy"
        width="794"
        height="196"
      />
    </Link>
  );
}
