import Link from 'next/link';

export default function TransparentLogo({ settings, light = false }) {
  // Keep the full vertical artwork in the masthead. CMS logos retain their own aspect ratio.
  const original = !light && !settings.logo;
  const src = settings.logo || (light ? '/logos/dedaphub-light.webp' : '/images/dedaphub-logo.jpg');
  return (
    <Link
      href="/"
      className={'wordmark' + (original ? ' original-logo' : '')}
      aria-label="Dedap Hub Education consultancy home"
    >
      <img
        src={src}
        alt="Dedap Hub Education consultancy"
        width={original ? 1220 : 794}
        height={original ? 702 : 196}
        loading={light ? 'lazy' : 'eager'}
      />
    </Link>
  );
}
