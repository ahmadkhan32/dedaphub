import { portal, canSave } from '@/lib/wordpress';
import ContactForm from './ContactForm';

export default async function AdmissionForm(props) {
  const { countries, settings, universities } = await portal();
  return (
    <ContactForm
      countries={countries}
      options={
        props.defaultType === 'contact'
          ? []
          : universities.map(({ name, programmes }) => ({
              name,
              programmes: programmes.map(({ name, level }) => ({ name, level })),
            }))
      }
      whatsapp={settings.whatsapp}
      canSave={canSave}
      {...props}
    />
  );
}
