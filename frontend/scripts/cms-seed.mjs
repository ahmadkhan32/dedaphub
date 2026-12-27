import { writeFileSync, copyFileSync } from 'node:fs';
import { UNIVERSITIES, SCHOLARSHIPS } from '../src/data/portalData.js';
import { slides } from '../src/data/slides.js';
const dir = new URL(
  '../../wordpress/wp-content/plugins/dedaphub-university-manager/includes/',
  import.meta.url,
);
const universities = UNIVERSITIES.map(
  ({ tier, sourceNote, verificationStatus, highlights, ...rest }) => rest,
);
const scholarships = SCHOLARSHIPS.map((s) => ({
  ...s,
  universitySlug: universities.find((u) => s.university === u.name || s.university.startsWith(u.name + ' ('))
    ?.slug,
}));
writeFileSync(
  new URL('starter.json', dir),
  JSON.stringify({ universities, slides, scholarships }, null, 2) + '\n',
);
copyFileSync(new URL('../src/data/countries.json', import.meta.url), new URL('countries.json', dir));
