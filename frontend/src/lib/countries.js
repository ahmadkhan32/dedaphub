import { parsePhoneNumberFromString } from 'libphonenumber-js/min';

const normalize = (text) =>
  text
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const aliases = {
  US: ['usa', 'america'],
  GB: ['uk', 'britain', 'great britain'],
  AE: ['uae'],
  KR: ['south korea'],
  CI: ['ivory coast'],
  TR: ['turkey'],
  CD: ['drc'],
  CZ: ['czech republic'],
  NZ: ['aotearoa'],
  SA: ['ksa'],
};
function rank(country, q) {
  const name = normalize(country.name),
    iso = country.iso.toLowerCase(),
    aka = aliases[country.iso] || [];
  if (iso === q || name === q || aka.includes(q)) return 0;
  if (country.dial && /^\+?[0-9 ]+$/.test(q)) {
    const prefix = '+' + q.replace(/\D/g, '');
    if (country.dial === prefix) return 1;
    return country.dial.startsWith(prefix) ? 2 : -1;
  }
  if (name.startsWith(q) || iso.startsWith(q) || aka.some((alias) => alias.startsWith(q))) return 2;
  return name.includes(q) || aka.some((alias) => alias.includes(q)) ? 3 : -1;
}
export const countryMatches = (country, query) => rank(country, normalize(query)) >= 0;
export function searchCountries(rows, query) {
  const q = normalize(query);
  if (!q) return rows;
  const groups = [[], [], [], []];
  for (const country of rows) groups[rank(country, q)]?.push(country);
  return groups.flat();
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
