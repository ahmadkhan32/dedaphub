import { parsePhoneNumberFromString } from 'libphonenumber-js/min';

export function countryMatches(country, query) {
  const normalize = (text) =>
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const alias =
    { US: 'usa america', GB: 'uk britain', AE: 'uae', KR: 'south korea', CI: 'ivory coast' }[country.iso] ||
    '';
  return normalize([country.name, country.iso, country.dial, alias].join(' ')).includes(
    normalize(query.trim()),
  );
}

export function validateSubmission(raw, countries) {
  const text = (name) => (typeof raw?.[name] === 'string' ? raw[name].trim() : '');
  const country = countries.find((c) => c.iso === text('country_code'));
  if (!country) return { error: 'Select your country or territory.' };
  const { iso, name, dial } = country;
  const full_name = text('full_name'),
    email = text('email'),
    entered = text('phone');
  const enquiry_type = text('enquiry_type'),
    student_category = text('student_category') || 'international';
  if (!full_name || full_name.length > 120) return { error: 'Enter your full name (up to 120 characters).' };
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    return { error: 'Enter a valid email address or leave it blank.' };
  let phone = null;
  if (entered) {
    const invalid = { error: 'Check the phone number and country code, or leave the number blank.' };
    if (!/^\+?[\d ().-]{4,32}$/.test(entered)) return invalid;
    const domestic = entered.replace(/[ ().-]/g, '');
    if (!dial && !domestic.startsWith('+'))
      return { error: 'Include the international prefix for your phone number.' };
    const shared = { PN: 'NZ', GS: 'FK', TF: 'RE', UM: 'US' }[iso] || iso;
    let parsed = parsePhoneNumberFromString(domestic, { defaultCountry: shared, extract: false });
    if (!domestic.startsWith('+') && dial && (!parsed || '+' + parsed.countryCallingCode !== dial))
      parsed = parsePhoneNumberFromString(dial + domestic, { extract: false });
    if (!parsed?.isValid() || (dial && '+' + parsed.countryCallingCode !== dial) || parsed.number.length > 16)
      return invalid;
    phone = parsed.number;
  }
  const preferred_level = text('preferred_level') || null;
  if (
    !['application', 'counselling', 'registration', 'contact', 'fee_quote', 'partner_agent'].includes(
      enquiry_type,
    ) ||
    !['international', 'malaysian'].includes(student_category) ||
    (preferred_level && !['foundation', 'diploma', 'bachelor', 'masters', 'phd'].includes(preferred_level))
  )
    return { error: 'Please check your study preferences.' };
  const details = {};
  for (const key of ['preferred_university_name', 'preferred_course', 'preferred_intake', 'message']) {
    const value = text(key);
    if (value.length > (key === 'message' ? 2000 : 200))
      return { error: 'Please shorten your message or study preferences.' };
    details[key] = value || null;
  }
  return {
    data: {
      country: name,
      country_code: iso,
      dial_code: dial || null,
      full_name,
      phone,
      email: email || null,
      enquiry_type,
      preferred_level,
      student_category,
      ...details,
      status: 'new',
    },
  };
}
