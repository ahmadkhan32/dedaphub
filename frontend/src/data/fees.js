// Amounts as printed by the institution, without deriving tax, annual or total amounts.
const schedules = [
  [
    'asia-pacific-university',
    '2026',
    'https://publicwebsite-media.apu.edu.my/assets/2026-02/e2026Jan-APU%20Fee%20Guide_Int%20UG_3.8.pdf?VersionId=mHI74oCK26ON7iYLokGJrTjiaUy94J1F#page=1',
    [
      ['Foundation in Computing & Technology', 'total_programme', null, 28400],
      ['Diploma in Information & Communication Technology', 'total_programme', null, 54200],
    ],
  ],
  [
    'universiti-malaya',
    '2025/2026',
    'https://study.um.edu.my/doc/tution-fee/Fee%20Structure%2C%20UG%2C%20International%20-%20Updated%2022%20Oct%202025.pdf',
    [
      ['Bachelor of Civil Engineering', 'total_programme', null, 132100],
      ['Bachelor of Computer Science (Artificial Intelligence)', 'total_programme', null, 89200],
      ['Bachelor of Medicine & Bachelor of Surgery (MBBS)', 'total_programme', null, 673200],
    ],
  ],
  [
    'monash-university-malaysia',
    '2027',
    'https://www.monash.edu.my/study/undergraduate/fees',
    [
      ['Bachelor of Computer Science', 'per_year', 48480, 57600],
      ['Bachelor of Engineering (Honours)', 'per_year', 56160, 68160],
      ['Bachelor of Medical Science & Doctor of Medicine (MD)', 'per_year', 120960, 148320],
    ],
  ],
  [
    'heriot-watt-university-malaysia',
    '2026/2027',
    'https://www.hw.ac.uk/malaysia/study/fees-and-funding/tuition-fees',
    [
      ['Foundation in Science', 'total_programme', 29370, 39718.2],
      ['BSc (Hons) Actuarial Science', 'per_year', 45240, 55035.2],
      ['BSc (Hons) Psychology', 'per_year', 39300, 51007.2],
    ],
  ],
];

export function publishedFees(university) {
  const schedule = schedules.find(([slug]) => slug === university.slug);
  if (!schedule) return [];
  const [, academicYear, sourceUrl, prices] = schedule;
  return prices.flatMap(([programme, period, malaysian, international]) => {
    const entry = university.programmes.find((p) => p.name === programme);
    if (!entry) throw Error('Unmatched tuition source for ' + programme);
    return Object.entries({ international, malaysian })
      .filter(([, amount]) => amount !== null)
      .map(([category, amount]) => ({
        notes:
          university.shortName === 'APU'
            ? 'Full payment option including the library fee. Service tax is excluded.'
            : '',
        programme,
        level: entry.level,
        category,
        min: amount,
        max: amount,
        currency: 'MYR',
        period,
        academicYear,
        sourceUrl,
        verifiedAt: '2026-12-28',
        verificationStatus: 'verified_official',
      }));
  });
}
