'use client';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { validateSubmission } from '@/lib/countries';
import CountrySelect from './CountrySelect';
import PhoneInput from './PhoneInput';
import { levelName } from '@/lib/catalogue';

const titles = {
  application: 'Application request',
  counselling: 'Student enquiry',
  registration: 'Student registration',
  contact: 'Contact request',
};
export default function ContactForm({
  countries,
  options,
  whatsapp,
  canSave,
  defaultUniversity = '',
  defaultType = 'counselling',
  defaultCourse = '',
  defaultLevel = '',
}) {
  const [country, setCountry] = useState(() => countries.find((c) => c.iso === 'PK') || countries[0]);
  const [error, setError] = useState(''),
    [sending, setSending] = useState(false),
    [sent, setSent] = useState(false),
    [draft, setDraft] = useState('');
  async function submit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (formData.get('website')) return;
    const { data, error } = validateSubmission(
      { ...Object.fromEntries(formData), country_code: country.iso, enquiry_type: defaultType },
      countries,
    );
    setError(error || '');
    if (error) return;
    if (canSave) {
      setSending(true);
      try {
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (res.ok && (await res.json()).ok) {
          setSent(true);
          return;
        }
      } catch {
      } finally {
        setSending(false);
      }
      setError('We could not confirm receipt. You can use the WhatsApp draft below.');
    }
    setDraft(
      [
        titles[defaultType],
        data.full_name,
        data.country + ' (' + country.iso + ')',
        data.phone,
        data.email,
        data.preferred_university_name,
        data.preferred_course,
        levelName(data.preferred_level),
        data.student_category + ' student',
        data.preferred_intake,
        data.message,
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
  if (sent)
    return (
      <div className="panel" role="status">
        <CheckCircle2 />
        <h3>{titles[defaultType]} received</h3>
        <p>Thank you. Your details have been saved.</p>
        <button type="button" className="text-link" onClick={() => setSent(false)}>
          Start another form
        </button>
      </div>
    );
  return (
    <form
      className="panel student-form"
      onChange={() => {
        setDraft('');
        setError('');
      }}
      onSubmit={submit}
    >
      <CountrySelect
        countries={countries}
        country={country}
        onSelect={(c) => {
          setCountry(c);
          setDraft('');
          setError('');
        }}
      />
      <label className="span">
        Full name *
        <input autoComplete="name" name="full_name" placeholder="Your full name" required maxLength={120} />
      </label>
      <PhoneInput country={country} />
      <label>
        Email address <small>(optional)</small>
        <input type="email" name="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
      </label>
      {defaultType !== 'contact' && (
        <>
          <label>
            Study level
            <select name="preferred_level" defaultValue={defaultLevel}>
              <option value="">Undecided</option>
              {['foundation', 'diploma', 'bachelor', 'masters', 'phd'].map((key) => (
                <option key={key} value={key}>
                  {levelName(key)}
                </option>
              ))}
            </select>
          </label>
          <label>
            Student category
            <select name="student_category">
              <option value="international">International</option>
              <option value="malaysian">Malaysian</option>
            </select>
          </label>
          <label className="span">
            Preferred university
            <select name="preferred_university_name" defaultValue={defaultUniversity}>
              <option value="">Help me choose</option>
              {options.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Programme
            <input
              name="preferred_course"
              defaultValue={defaultCourse}
              maxLength={200}
              placeholder="Subject or degree"
            />
          </label>
          <label>
            Target intake
            <input name="preferred_intake" maxLength={100} placeholder="Month and year" />
          </label>
        </>
      )}
      <label className="span">
        Your message
        <textarea
          name="message"
          rows="3"
          maxLength={2000}
          placeholder="Tell us how we can help. Please leave out sensitive documents and ID numbers."
        />
      </label>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
      />
      <p className="span note">
        {canSave
          ? 'Leave a phone number or email if you would like a reply.'
          : 'Online saving is unavailable. Prepare a draft here, then review and send it yourself on WhatsApp.'}{' '}
        <a href="/privacy-policy">Privacy policy</a>
      </p>
      {error && (
        <p role="alert" className="span error">
          {error}
        </p>
      )}
      {draft ? (
        <div className="span" role="status">
          <p>
            <strong>Review your draft</strong> · Nothing sent yet
          </p>
          <pre>{draft}</pre>
          <a
            className="btn-primary"
            href={whatsapp + '?text=' + encodeURIComponent(draft)}
            target="_blank"
            rel="noreferrer"
          >
            Open WhatsApp <ArrowUpRight size={17} />
          </a>
        </div>
      ) : (
        <button type="submit" disabled={sending} className="btn-primary span">
          {sending
            ? 'Sending…'
            : canSave
              ? 'Submit ' + titles[defaultType].toLowerCase()
              : 'Prepare WhatsApp draft'}
        </button>
      )}
    </form>
  );
}
