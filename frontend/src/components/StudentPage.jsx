import AdmissionForm from './AdmissionForm';
import { portal } from '@/lib/wordpress';
export default async function StudentPage({ title, description, kind, slug }) {
  const { settings, universities } = await portal();
  return (
    <section className="wrap block-space form-layout">
      <div>
        <div className="eyebrow">Student services</div>
        <h1 className="headline">{title}</h1>
        <p>{description}</p>
        <a className="text-link" href={settings.tel}>
          {settings.phone}
        </a>
        <a className="text-link my-3" href={'mailto:' + settings.email}>
          {settings.email}
        </a>
        <a className="btn-outline-navy mt-3" href={settings.whatsapp}>
          Chat on WhatsApp
        </a>
      </div>
      <AdmissionForm
        defaultUniversity={
          slug
            ? (universities.find((u) => u.slug === slug) || universities.find((u) => u.starterSlug === slug))
                ?.name
            : ''
        }
        defaultType={kind}
      />
    </section>
  );
}
