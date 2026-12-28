'use client';
import { useState, useRef } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { validateSubmission } from '@/lib/countries';
import CountrySelect from './CountrySelect';
import PhoneInput from './PhoneInput';
import { levelName } from '@/lib/catalogue';

const OTHER = '__other__';
const levels = ['foundation', 'diploma', 'bachelor', 'masters', 'phd'];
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
  const [university, setUniversity] = useState(defaultUniversity),
    [level, setLevel] = useState(defaultLevel),
    [course, setCourse] = useState(defaultCourse);
  const attempt = useRef(null),
    pending = useRef(false);
  const programmes = options.find((u) => u.name === university)?.programmes || [];
  const groups = levels.filter((key) => !level || level === key).map((key) => ({
    level: key,
    names: [...new Set(programmes.filter((p) => p.level === key).map((p) => p.name))].sort(),
  })).filter((group) => group.names.length);
  const custom = course === OTHER;
  const [country, setCountry] = useState(() => countries.find((c) => c.iso === 'PK') || countries[0]);
  const [error, setError] = useState(''),
    [sending, setSending] = useState(false),
    [sent, setSent] = useState(''),
    [draft, setDraft] = useState('');
  async function submit(e) {
    e.preventDefault();
    if (pending.current) return;
    const formData = new FormData(e.currentTarget);
    if (formData.get('website')) return;
    if (custom && !formData.get('preferred_course')?.trim()) {
      setError('Enter the name of the programme you want to study.');
      e.currentTarget.elements.namedItem('preferred_course')?.focus();
      return;
    }
    if (!level && course && !custom) {
      const chosen = programmes.filter((p) => p.name === course);
      if (chosen.length === 1) formData.set('preferred_level', chosen[0].level);
    }
    const { data, error } = validateSubmission(
      { ...Object.fromEntries(formData), country_code: country.iso, enquiry_type: defaultType },
      countries,
    );
    setError(error || '');
    if (error) return;
    if (canSave) {
      pending.current = true;
      setSending(true);
      try {
        const body = JSON.stringify(data);
        if (attempt.current?.body !== body) attempt.current = { body, id: crypto.randomUUID() };
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, request_id: attempt.current.id }),
        });
        if (res.ok && (await res.json()).ok) {
          const receipt=attempt.current.id;
          attempt.current = null;
          setDraft('');
          setUniversity(defaultUniversity);
          setLevel(defaultLevel);
          setCourse(defaultCourse);
          setSent(receipt);
          window.dispatchEvent(new Event('dedap:lead'));
          return;
        }
      } catch {
      } finally {
        pending.current = false;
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
        data.preferred_university_name && 'University: ' + data.preferred_university_name,
        data.preferred_course && 'Programme: ' + data.preferred_course,
        levelName(data.preferred_level),
        defaultType !== 'contact' && data.student_category + ' student',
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
        <p>Private tracking reference (keep this safe): <strong>{sent}</strong></p>
        <a className="text-link" href="/track-application">Track your application</a>
        <button type="button" className="text-link" onClick={() => setSent('')}>
          Start another form
        </button>
      </div>
    );
  return (
    <form
      method="post"
      aria-busy={sending}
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
            <select
              name="preferred_level"
              value={level}
              onChange={(e) => {
                const next = e.target.value;
                if (
                  next &&
                  programmes.some((p) => p.name === course) &&
                  !programmes.some((p) => p.name === course && p.level === next)
                )
                  setCourse('');
                setLevel(next);
              }}
            >
              <option value="">Undecided</option>
              {levels.map((key) => (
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
            <select
              name="preferred_university_name"
              value={university}
              onChange={(e) => {
                if (!custom) setCourse('');
                setUniversity(e.target.value);
              }}
            >
              <option value="">Help me choose</option>
              {options.map(({ name }) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="span">
            Programme
            <select
              name={custom ? 'programme_choice' : 'preferred_course'}
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">{!university ? 'Choose a university or enter your own course' :
                groups.length ? 'Select a programme' : 'No listed courses at this level'}</option>
              {groups.map((group) => (
                <optgroup key={group.level} label={levelName(group.level)}>
                  {group.names.map((name) => <option key={name} value={name}>{name}</option>)}
                </optgroup>
              ))}
              <option value={OTHER}>Other — enter my own course</option>
            </select>
          </label>
          {custom && (
            <label>
              Your course name *
              <input name="preferred_course" required maxLength={200} pattern=".*\S.*"
                placeholder="Enter a course or subject" />
            </label>
          )}
          <label className={custom ? '' : 'span'}>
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
          {canSave && (
            <button type="submit" disabled={sending} className="btn-outline-navy mr-2 mb-2">
              {sending ? 'Sending…' : 'Retry submission'}
            </button>
          )}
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
