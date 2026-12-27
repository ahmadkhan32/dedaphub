import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { UNIVERSITIES } from '../src/data/portalData.js';
import { catalogue, verified, allowedUrl } from '../src/lib/catalogue.js';
import { validateSubmission, countryMatches } from '../src/lib/countries.js';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js/min';

const countries = JSON.parse(readFileSync('src/data/countries.json'));
const sample = { country_code: 'PK', full_name: 'Student', enquiry_type: 'contact' };
const check = (extra) => validateSubmission({ ...sample, ...extra }, countries);
test('country index and CMS data agree', () => {
  assert.equal(new Set(countries.map((c) => c.iso)).size, 252);
  assert.equal(countries.length, 252);
  assert.deepEqual(
    countries,
    JSON.parse(
      readFileSync('../wordpress/wp-content/plugins/dedaphub-university-manager/includes/countries.json'),
    ),
  );
  for (const iso of getCountries())
    assert.equal(countries.find((c) => c.iso === iso)?.dial, '+' + getCountryCallingCode(iso));
  for (const q of ['+92', 'PK', 'paki'])
    assert.ok(
      countryMatches(
        countries.find((c) => c.iso === 'PK'),
        q,
      ),
    );
});
test('all four request types accept both contact fields blank and derive trusted country fields', () => {
  for (const enquiry_type of ['contact', 'counselling', 'application', 'registration']) {
    const { data } = check({ enquiry_type, country: 'spoof', dial_code: '+1', email: ' ', phone: '' });
    assert.deepEqual([data.country, data.dial_code, data.phone, data.email], ['Pakistan', '+92', null, null]);
  }
});
test('optional phone and email are validated independently', () => {
  assert.equal(check({ phone: '0332 0809686' }).data.phone, '+923320809686');
  assert.equal(check({ country_code: 'IE', phone: '+353 87 123 4567' }).data.phone, '+353871234567');
  assert.equal(check({ email: 'student@example.org' }).data.email, 'student@example.org');
  for (const input of [
    { phone: 'asdf' },
    { phone: '1111' },
    { phone: '+353871234567' },
    { email: 'abc@' },
    { country_code: 'XX' },
    { full_name: '' },
  ])
    assert.ok(check(input).error);
});
test('tuition is programme scoped with explicit sources, dates and years', () => {
  const { universities, programmes, fees } = catalogue(UNIVERSITIES);
  assert.equal(universities.length, 15);
  assert.equal(new Set(programmes.map((p) => p.slug)).size, 70);
  assert.equal(fees.length, 17);
  for (const u of universities) {
    assert.ok(u.programmes.some((p) => p.url && p.entry));
    for (const f of u.fees) {
      for (const mutation of [
        { programme: 'Other programme' },
        { sourceUrl: 'https://invalid.example/' },
        { verifiedAt: '' },
        { academicYear: '' },
        { verificationStatus: 'estimated_range' },
        { verifiedAt: '2099-01-01' },
        { min: -1 },
      ]) {
        assert.equal(verified({ ...f, ...mutation }, u), false);
      }
    }
  }
  assert.equal(allowedUrl('//not-local.example', true), '');
  assert.equal(allowedUrl('javascript:bad', true), '');
});
