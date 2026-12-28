import Link from 'next/link';

export default function TransparentLogo({ settings, footer = false, onClick }) {
  const custom = Boolean(settings.logo);
  return (
    <Link
      href="/"
      onClick={onClick}
      className={custom ? 'wordmark custom-logo' : 'wordmark'}
      aria-label="Dedap Hub Education consultancy home"
    >
      <img
        src={settings.logo || '/logos/dedaphub-light.webp'}
        alt={custom ? 'Dedap Hub Education consultancy' : 'Dedap Hub'}
        width={794}
        height={196}
        loading={footer ? 'lazy' : 'eager'}
      />
      {!custom && <span>Education consultancy</span>}
    </Link>
  );
}
