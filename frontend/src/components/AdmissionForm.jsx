import { portal, canSave } from '@/lib/wordpress';
import ContactForm from './ContactForm';

export default async function AdmissionForm(props) {
  const { countries, settings, universities } = await portal();
  return (
    <ContactForm
      countries={countries}
      options={universities.map((u) => u.name)}
      whatsapp={settings.whatsapp}
      canSave={canSave}
      {...props}
    />
  );
}
