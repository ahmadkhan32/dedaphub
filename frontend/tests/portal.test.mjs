import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { UNIVERSITIES } from '../src/data/portalData.js';
import { catalogue, verified, allowedUrl, pathwayPreview } from '../src/lib/catalogue.js';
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
  assert.equal(check({ country_code: 'MY', phone: '011-6798 8719' }).data.phone, '+601167988719');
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
  assert.equal(new Set(programmes.map((p) => p.slug)).size, 145);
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

import { searchCountries } from '../src/lib/countries.js';
import { feeGroups, uniqueAwards, uniqueSlides } from '../src/lib/catalogue.js';
test('search prioritizes an exact country code, alias or prefix', () => {
  for (const [q, iso] of [
    ['IN', 'IN'],
    ['UK', 'GB'],
    [' 92 ', 'PK'],
    ['UAE', 'AE'],
    ['+353', 'IE'],
    ['USA', 'US'],
    ['PK', 'PK'],
    ['Ivory coast', 'CI'],
  ])
    assert.equal(searchCountries(countries, q)[0].iso, iso);
  assert.deepEqual(
    searchCountries(countries, '+1').map((c) => c.iso),
    countries.filter((c) => c.dial === '+1').map((c) => c.iso),
  );
  assert.equal(searchCountries(countries, '').length, 252);
});
test('re-imports share programme and institution identities without losing distinct prices', () => {
  const { programmes, universities, fees } = catalogue([...UNIVERSITIES, ...structuredClone(UNIVERSITIES)]);
  assert.deepEqual(
    [universities.length, programmes.length, fees.length, feeGroups(fees).length],
    [15, 145, 17, 11],
  );
  assert.equal(feeGroups(fees).filter((g) => g.amounts.length === 2).length, 6);
  const [u] = UNIVERSITIES;
  const original = u.fees[0],
    p = u.programmes.find((p) => p.name === original.programme);
  const copy = {
    ...u,
    slug: u.slug + '-2',
    name: ' ' + u.name.toLowerCase(),
    id: 29,
    programmes: [{ ...p, id: 79 }],
    fees: [{ ...original, universityId: 29, programmeId: 79 }],
  };
  const merged = catalogue([{ ...u, id: 23, programmes: [{ ...p, id: 22 }], fees: [] }, copy]);
  assert.equal(merged.universities.length, 1);
  assert.equal(merged.fees[0].programmeId, 22);
  assert.equal(merged.fees[0].universityId, 23);
  assert.equal(merged.fees[0].programmeSlug, merged.programmes[0].slug);
  const distinct = catalogue([
    { ...u, programmes: [p, { ...p, level: 'masters' }] },
    { ...copy, name: 'Another institution', fees: [] },
  ]);
  assert.equal(distinct.universities.length, 2);
  assert.equal(new Set(distinct.programmes.map((p) => p.slug)).size, 3);
  assert.equal(distinct.fees.length, 1);
});
test('fee revisions are scoped by year, student category, currency and period', () => {
  const [u] = UNIVERSITIES;
  const f = u.fees[0];
  const quote = (...rows) => catalogue([{ ...u, fees: rows }]).fees;
  assert.equal(quote(f, { ...f, min: f.min - 1 }).length, 0);
  assert.deepEqual(quote({ ...f, verifiedAt: '2024-01-01', min: f.min - 1 }, f), quote(f));
  assert.equal(
    quote(
      f,
      { ...f, category: 'malaysian' },
      { ...f, academicYear: '2023' },
      { ...f, period: 'per_year' },
      { ...f, currency: 'USD' },
    ).length,
    5,
  );
  assert.equal(quote({ ...f, universityId: 20 }).length, 0);
  const award = { name: 'Scholarship', university: 'One' };
  const slide = { heading: 'First', poster: 'poster.jpg', video: 'campus.mp4' };
  assert.equal(uniqueAwards([award, award, { ...award, university: 'Two' }]).length, 2);
  assert.equal(uniqueSlides([slide, slide, { ...slide, video: 'graduation.mp4' }]).length, 2);
});

test('home previews keep programme details paired with the right campus and handle sparse data', () => {
  const { programmes } = catalogue(UNIVERSITIES);
  for (const key of ['level', 'course']) {
    for (const value of new Set(programmes.map((p) => p[key]))) {
      const matches = programmes.filter((p) => p[key] === value);
      const { count, examples } = pathwayPreview(matches);
      assert.equal(count, matches.length);
      assert.equal(examples.length, Math.min(2, count));
      assert.equal(new Set(examples.map((p) => p.slug)).size, examples.length);
      for (const p of examples) {
        const match = matches.find((m) => m.slug === p.slug);
        assert.equal(p.universityName, match.universityName);
        assert.equal(p.name, match.name);
        assert.equal(p.durationMonths, match.durationMonths);
      }
      if (new Set(matches.map((p) => p.universitySlug)).size > 1) {
        assert.notEqual(examples[0].universityName, examples[1].universityName);
      }
    }
  }
  assert.equal(pathwayPreview(programmes.slice(0, 1)).examples.length, 1);
  assert.deepEqual(pathwayPreview([]), { count: 0, examples: [] });
});

test('every university has a distinct choice of courses and identical titles in the CMS seed', () => {
  const seed = JSON.parse(readFileSync('../wordpress/wp-content/plugins/dedaphub-university-manager/includes/starter.json'));
  for (const uni of UNIVERSITIES) {
    const names = new Set(uni.programmes.map(p => p.name.toLowerCase().trim()));
    assert.equal(names.size, uni.programmes.length);
    assert.ok(names.size >= 8, uni.name);
    assert.deepEqual(seed.universities.find(u => u.slug === uni.slug).programmes, uni.programmes);
    for (const p of uni.programmes.filter(p => !p.durationMonths)) {
      assert.match(p.url, /^https:\/\//);
      assert.ok(!uni.fees.some(f => f.programme === p.name));
    }
  }
});
