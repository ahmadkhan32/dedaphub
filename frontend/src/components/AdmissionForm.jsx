'use client';

import { useState } from 'react';
import { UNIVERSITIES, STUDY_LEVELS, SITE_CONFIG } from '@/data/portalData';

export default function AdmissionForm({ defaultType = 'counselling', defaultUniversity = '' }) {
  const [form, setForm] = useState({
    enquiry_type: defaultType,
    full_name: '',
    email: '',
    phone: '',
    nationality: 'Pakistan',
    preferred_level: 'bachelor',
    preferred_university_name: defaultUniversity,
    student_category: 'international',
    preferred_intake: 'September / October 2026',
    message: ''
  });
  const [state, setState] = useState({ loading: false, ok: false, error: '', savedTo: '' });

  const update = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setState({ loading: true, ok: false, error: '', savedTo: '' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit enquiry.');
      setState({ loading: false, ok: true, error: '', savedTo: data.storage || 'recorded' });
    } catch (err) {
      setState({ loading: false, ok: false, error: err.message, savedTo: '' });
    }
  };

  if (state.ok) {
    return (
      <div className="bg-[#F0F7F2] border border-[#2B7A4B] rounded-lg p-6">
        <h3 className="text-lg font-bold text-[#1B5E36]">Enquiry Received!</h3>
        <p className="text-sm text-[#22283A] mt-2">
          Thank you, <strong>{form.full_name}</strong>. Our admissions counsellor will contact you at{' '}
          <strong>{form.phone}</strong> / <strong>{form.email}</strong>.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Continue on WhatsApp ({SITE_CONFIG.contactPhoneDisplay})
          </a>
          <button
            type="button"
            onClick={() => setState({ loading: false, ok: false, error: '', savedTo: '' })}
            className="btn-outline-navy"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border border-[#DFE3EC] rounded-lg p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-full-name">
            Full Name *
          </label>
          <input
            id="dh-full-name"
            required
            value={form.full_name}
            onChange={update('full_name')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-email">
            Email Address *
          </label>
          <input
            id="dh-email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-phone">
            Phone / WhatsApp *
          </label>
          <input
            id="dh-phone"
            required
            value={form.phone}
            onChange={update('phone')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
            placeholder="+92 3XX XXXXXXX"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-nationality">
            Nationality
          </label>
          <input
            id="dh-nationality"
            value={form.nationality}
            onChange={update('nationality')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-level">
            Study Level
          </label>
          <select
            id="dh-level"
            value={form.preferred_level}
            onChange={update('preferred_level')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm bg-white"
          >
            {STUDY_LEVELS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.shortName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-cat">
            Student Category
          </label>
          <select
            id="dh-cat"
            value={form.student_category}
            onChange={update('student_category')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm bg-white"
          >
            <option value="international">International Student</option>
            <option value="malaysian">Malaysian Citizen</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-intake">
            Target Intake
          </label>
          <input
            id="dh-intake"
            value={form.preferred_intake}
            onChange={update('preferred_intake')}
            className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-uni">
          Preferred University (Optional)
        </label>
        <select
          id="dh-uni"
          value={form.preferred_university_name}
          onChange={update('preferred_university_name')}
          className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm bg-white"
        >
          <option value="">— Help me shortlist the best option —</option>
          {UNIVERSITIES.map((u) => (
            <option key={u.slug} value={u.name}>
              {u.name} ({u.type.replace('_', ' ')})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#222E68] uppercase mb-1" htmlFor="dh-msg">
          Your Academic Background / Questions
        </label>
        <textarea
          id="dh-msg"
          rows={4}
          value={form.message}
          onChange={update('message')}
          className="w-full rounded border border-[#CBD2DF] px-3 py-2 text-sm"
          placeholder="Tell us your previous qualification, grades, preferred course, and budget range..."
        />
      </div>

      {state.error && <p className="text-sm text-[#A62626] font-semibold">{state.error}</p>}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" disabled={state.loading} className="btn-gold">
          {state.loading ? 'Submitting...' : 'Submit Free Assessment'}
        </button>
        <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-navy">
          Or Chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
