'use client';
import { useState, useId, useRef } from 'react';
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
  const [university, setUniversity] = useState(defaultUniversity),
    [level, setLevel] = useState(defaultLevel),
    [course, setCourse] = useState(defaultCourse);
  const attempt = useRef(null),
    pending = useRef(false),
    suggestions = useId();
  const programmes = options.find((u) => u.name === university)?.programmes || [];
  const courses = [...new Set(programmes.filter((p) => !level || p.level === level).map((p) => p.name))];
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
        data.preferred_university_name,
        data.preferred_course,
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
            <select
              name="preferred_university_name"
              value={university}
              onChange={(e) => {
                if (programmes.some((p) => p.name === course)) setCourse('');
                setUniversity(e.target.value);
              }}
            >
              <option value="">Help me choose</option>
              {options.map(({ name }) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Programme
            <input
              name="preferred_course"
              value={course}
              list={courses.length ? suggestions : undefined}
              onChange={(e) => {
                const value = e.target.value;
                setCourse(value);
                const selected = programmes.filter((p) => p.name === value);
                if (selected.length === 1) setLevel(selected[0].level);
              }}
              maxLength={200}
              placeholder={courses.length ? 'Choose or type a course' : 'Subject or degree'}
            />
            {courses.length > 0 && (
              <datalist id={suggestions}>
                {courses.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            )}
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
