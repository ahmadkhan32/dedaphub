// Programme titles from the linked university directories. These are study
// choices, not claims that an intake is open or that an applicant qualifies.
// An unknown duration stays null, and no fee is inferred from a related course.
const computing = 'computer-science-it', business = 'business-management';
const health = 'medicine-health-sciences', finance = 'accounting-finance';
const directory = (url, course, names, level = 'bachelor', durationMonths = null) =>
  names.map(name => ({ name, course, level, url, durationMonths }));

export const additionalProgrammes = {
  'universiti-malaya': directory('https://study.um.edu.my/faculty-of-computer-science', computing,
    ['Software Engineering', 'Computer System and Network', 'Multimedia Computing', 'Data Science', 'Information System']
      .map(track => 'Bachelor of Computer Science (' + track + ')')),
  'universiti-kebangsaan-malaysia': [
    ...directory('https://www.ukm.my/studyukm/computer-science-bachelors-hons/', computing, ['Bachelor of Computer Science with Honours']),
    ...directory('https://www.ukm.my/studyukm/information-technology-bachelors-hons/', computing, ['Bachelor of Information Technology with Honours']),
    ...directory('https://www.ukm.my/studyukm/civil-engineering-bachelors-hons/', 'engineering', ['Bachelor of Civil Engineering with Honours']),
    ...directory('https://www.ukm.my/studyukm/mechanical-engineering-bachelors-hons/', 'engineering', ['Bachelor of Mechanical Engineering with Honours']),
  ],
  'universiti-putra-malaysia': [
    ...directory('https://upm.edu.my/admission/programmes/undergraduate-75800', computing, [
      'Bachelor of Computer Science (Multimedia Computing) with Honours', 'Bachelor of Computer Science (Computer Network) with Honours',
    ]),
    ...directory('https://fsktm.upm.edu.my/upload/dokumen/20260128092450Brochure_Undergraduate_Programme_%281%29.pdf#page=2', computing, ['Bachelor of Software Engineering with Honours']),
    ...directory('https://eng.upm.edu.my/academic/undergraduate/bachelor_program_admission_requirements-2288', 'engineering', [
      'Bachelor of Civil Engineering with Honours', 'Bachelor of Mechanical and Manufacturing Engineering with Honours',
    ]),
  ],
  'universiti-sains-malaysia': [
    ...directory('https://admission.usm.my/index.php/course-ug/us6481001-sarjana-muda-sains-komputer-kepujian-upu', computing, ['Bachelor in Software Engineering with Honours']),
    ...directory('https://admission.usm.my/index.php/course-ug/us6344001-sarjana-muda-perakaunan-kepujian-upu', finance, ['Bachelor of Accounting with Honours']),
    ...directory('https://admission.usm.my/index.php/course-ug-international/bachelor-of-computer-science-intelligent-computing-with-honours', computing, ['Bachelor in Computer Science (Intelligent Computing) with Honours']),
    ...directory('https://admission.usm.my/index.php/course-ug-international/0020-bachelor-of-management-with-honours', business, ['Bachelor of Management with Honours']),
  ],
  'universiti-teknologi-malaysia': directory('https://admission.utm.my/wp-content/uploads/sites/461/2026/10/UG-PROGRAMME-FEB-2027-INTAKE-LATEST.pdf#page=3', 'engineering', [
    'Bachelor of Civil Engineering with Honours', 'Bachelor of Chemical Process Engineering with Honours',
    'Bachelor of Mechanical Precision Engineering with Honours', 'Bachelor of Electronic Systems Engineering with Honours',
  ]),
  'universiti-utara-malaysia': [
    ...directory('https://www.uum.edu.my/admissions/application-guidelines/undergraduate-local/local', business, [
      'Bachelor of Technology Management with Honours', 'Bachelor of Operations Management with Honours', 'Bachelor of Public Management with Honours',
    ]),
    ...directory('https://www.uum.edu.my/admissions/application-guidelines/undergraduate-local/local', computing, ['Bachelor of Science with Honours (Information Technology)']),
    ...directory('https://www.uum.edu.my/admissions/application-guidelines/undergraduate-local/local', 'hospitality-tourism', ['Bachelor of Tourism Management with Honours']),
  ],
  'asia-pacific-university': directory('https://new.apu.edu.my/our-courses', computing, [
    'BSc (Hons) in Software Engineering', 'BSc (Hons) in Computer Science', 'BSc (Hons) in Computer Science (Data Analytics)',
    'Bachelor of Computer Science (Hons) (Artificial Intelligence)', 'BSc (Hons) in Computer Science (Quantum Computing)',
  ]),
  'taylors-university': [
    ...directory('https://university.taylors.edu.my/en/study/explore-all-programmes.html?level-of-study=undergraduate', computing, [
      'Bachelor of Computer Science (Honours)', 'Bachelor of Software Engineering (Honours)', 'Bachelor of Information Technology (Honours)',
    ]),
    ...directory('https://university.taylors.edu.my/en/study/explore-all-programmes.html', computing, ['Master in Applied Computing (Coursework)', 'Master of Computer Science'], 'masters'),
  ],
  'sunway-university': [
    ...directory('https://sunwayuniversity.edu.my/faculty-of-engineering-and-technology/courses/bachelor-of-science-honours-computer-science', computing, ['BSc (Honours) in Computer Science']),
    ...directory('https://sunwayuniversity.edu.my/sunway-university-lancaster-university/programmes', computing, [
      'BSc (Honours) in Artificial Intelligence', 'Bachelor of Software Engineering (Hons)', 'Bachelor of Information Systems (Honours) (Data Analytics)',
    ]),
    ...directory('https://sunwayuniversity.edu.my/sunway-university-lancaster-university/programmes', 'engineering', [
      'Bachelor of Mechanical Engineering with Honours', 'Bachelor of Chemical Engineering with Honours',
    ]),
  ],
  'ucsi-university': directory('https://www.ucsiuniversity.edu.my/undergraduate/english-language', 'engineering', [
    'Bachelor of Mechatronics Engineering with Honours', 'Bachelor of Mechanical Engineering with Honours',
    'Bachelor of Electrical and Electronics Engineering with Honours', 'Bachelor of Computer Engineering (Artificial Intelligence) with Honours',
    'Bachelor of Civil Engineering with Honours', 'Bachelor of Petroleum Engineering with Honours',
  ]),
  'multimedia-university': [
    ...directory('https://www.mmu.edu.my/pogrammes-all/undergraduate-all/degree/', finance, ['Bachelor in Accounting (Honours)', 'Bachelor in Finance (Honours)']),
    ...directory('https://www.mmu.edu.my/pogrammes-all/undergraduate-all/degree/', business, ['Bachelor in Business Management (Honours)', 'Bachelor in Marketing (Honours)', 'Bachelor in Digital Enterprise Management (Honours)']),
    ...directory('https://www.mmu.edu.my/pogrammes-all/undergraduate-all/degree/', computing, ['Bachelor of Science (Honours) in Applied Artificial Intelligence']),
  ],
  'segi-university': [
    ...directory('https://www.segi.edu.my/bachelor-of-computer-science-hons-1/', computing, ['Bachelor of Computer Science (Honours)']),
    ...directory('https://university.segi.edu.my/course/bachelor-of-mechanical-engineering-hons/', 'engineering', ['Bachelor of Mechanical Engineering with Honours']),
    ...directory('https://www.segi.edu.my/brochures/Engineering.pdf#page=12', 'engineering', ['Bachelor of Civil Engineering with Honours', 'Bachelor of Electrical and Electronics Engineering with Honours']),
    ...directory('https://www.segi.edu.my/wp-content/uploads/2024/08/Bachelor-of-Accounting-and-Finance-Honours.pdf', finance, ['Bachelor of Accounting and Finance (Honours)']),
  ],
  'monash-university-malaysia': [
    ...directory('https://www.monash.edu.my/science/courses/undergraduate/courses', computing, ['Bachelor of Applied Data Science'], 'bachelor', 36),
    ...directory('https://www.monash.edu.my/science/courses/undergraduate/courses', health, ['Bachelor of Medical Bioscience'], 'bachelor', 36),
    ...directory('https://www.monash.edu.my/study/undergraduate/pharmacy/bachelor-of-pharmaceutical-science', health, ['Bachelor of Pharmaceutical Science']),
    ...directory('https://www.monash.edu.my/study/undergraduate/pharmacy/bachelor-pharmacy', health, ['Bachelor of Pharmacy (Honours)']),
  ],
  'university-of-nottingham-malaysia': [
    ...directory('https://www.nottingham.edu.my/Study/Undergraduate-courses/Find-an-undergraduate-course/Find-a-course.aspx', computing, [
      'BSc (Hons) Computer Science with Artificial Intelligence', 'BSc (Hons) Mathematics and Data Science',
    ]),
    ...directory('https://www.nottingham.edu.my/Study/Undergraduate-courses/Find-an-undergraduate-course/Find-a-course.aspx', health, [
      'BSc (Hons) Biomedical Science', 'BSc (Hons) Nutrition', 'BPharm (Hons) Pharmacy', 'BSc (Hons) Psychology',
    ]),
  ],
  'heriot-watt-university-malaysia': [
    ...directory('https://www.hw.ac.uk/malaysia/study/undergraduate/computing-science', computing, ['BSc (Hons) Computing Science']),
    ...directory('https://www.hw.ac.uk/malaysia/study/undergraduate/information-systems-with-data-analytics', computing, ['BSc (Hons) Information Systems with Data Analytics']),
    ...directory('https://www.hw.ac.uk/malaysia/study/undergraduate/statistical-data-science', computing, ['BSc (Hons) Statistical Data Science']),
    ...directory('https://www.hw.ac.uk/malaysia/study/undergraduate/bachelor-business-administration-hons', business, ['Bachelor of Business Administration (Hons)']),
    ...directory('https://www.hw.ac.uk/malaysia/study/undergraduate/finance-with-data-analytics', finance, ['BSc (Hons) Finance with Data Analytics']),
  ],
};
