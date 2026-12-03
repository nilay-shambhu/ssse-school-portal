export const MOCK_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Admissions Open for Academic Session (Standards 1–12)',
    category: 'Admissions',
    date: 'Placeholder Date',
    summary: 'Online admission applications and document guidelines are now available for prospective families.',
  },
  {
    id: 'ann-2',
    title: 'Term Examination Schedule & Reporting Guidelines',
    category: 'Examinations',
    date: 'Placeholder Date',
    summary: 'Students are advised to check their standard-wise examination schedule and arrive 20 minutes prior.',
  },
  {
    id: 'ann-3',
    title: 'Parent-Teacher Consultative Meeting (PTM)',
    category: 'Parents',
    date: 'Placeholder Date',
    summary: 'Scheduled division-wise slots for academic progress review with class mentors.',
  },
];

export const MOCK_EVENTS = [
  {
    id: 'evt-1',
    title: 'Annual Science & Innovation Exhibition',
    category: 'Academics',
    date: 'Upcoming (Placeholder)',
    venue: 'Main Academic Courtyard',
    description: 'Student-led working models exploring sustainable energy, robotics, and botanical sciences.',
  },
  {
    id: 'evt-2',
    title: 'Sanskriti Utsav & Cultural Showcase',
    category: 'Culture',
    date: 'Upcoming (Placeholder)',
    venue: 'School Amphitheatre',
    description: 'Celebrating classical music, folk arts, and value-based theatre by primary and secondary wings.',
  },
  {
    id: 'evt-3',
    title: 'Inter-House Athletics & Yoga Meet',
    category: 'Sports',
    date: 'Upcoming (Placeholder)',
    venue: 'Campus Sports Ground',
    description: 'Track events, Surya Namaskar assemblies, and team sports fostering teamwork and vitality.',
  },
  {
    id: 'evt-4',
    title: 'Van Mahotsav Plantation Drive',
    category: 'Community',
    date: 'Archive (Placeholder)',
    venue: 'Green Campus Belt',
    description: 'Students and faculty planting native saplings across the school veranda perimeter.',
  },
];

export const MOCK_FACULTY = [
  {
    id: 'fac-1',
    name: 'Dr. Radhika Deshmukh (Placeholder)',
    designation: 'Principal & Academic Head',
    department: 'Institutional Leadership',
    qualifications: 'Ph.D. Education, M.Sc.',
    message: 'Education flourishes when curiosity is nurtured with values, warmth, and disciplined inquiry.',
  },
  {
    id: 'fac-2',
    name: 'Prof. Arvind Kulkarni (Placeholder)',
    designation: 'Vice Principal (Senior Wing)',
    department: 'Science & Mathematics',
    qualifications: 'M.Sc., M.Ed.',
    message: 'We guide students to build strong conceptual foundations without exam-driven stress.',
  },
  {
    id: 'fac-3',
    name: 'Ms. Sunita Patel (Placeholder)',
    designation: 'Primary Wing Coordinator',
    department: 'Foundational Learning',
    qualifications: 'M.A., B.Ed.',
    message: 'Every child learns joyfully when classrooms feel like sunlit gardens of discovery.',
  },
];

export const MOCK_TIMETABLES = {
  'Primary (Std 1–5)': [
    { day: 'Monday', periods: ['English', 'Mathematics', 'EVS', 'Art & Craft', 'Hindi', 'Library'] },
    { day: 'Tuesday', periods: ['Mathematics', 'English', 'Marathi/2nd Lang', 'Science Lab', 'Music', 'Sports'] },
    { day: 'Wednesday', periods: ['EVS', 'Mathematics', 'English', 'Computer', 'Value Ed.', 'Yoga'] },
    { day: 'Thursday', periods: ['English', 'Hindi', 'Mathematics', 'EVS', 'Drawing', 'Club Hour'] },
    { day: 'Friday', periods: ['Mathematics', 'English', 'EVS', 'Computer', 'Hindi', 'Games'] },
  ],
  'Secondary (Std 6–10)': [
    { day: 'Monday', periods: ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'IT Lab'] },
    { day: 'Tuesday', periods: ['Science', 'Mathematics', 'English', '2nd Language', 'History', 'Sports'] },
    { day: 'Wednesday', periods: ['English', 'Mathematics', 'Physics/Chem', 'Geography', 'Sanskrit', 'Library'] },
    { day: 'Thursday', periods: ['Mathematics', 'Biology', 'Social Studies', 'English', 'Art/SUPW', 'Yoga'] },
    { day: 'Friday', periods: ['Science', 'English', 'Mathematics', 'Hindi', 'Civics', 'Mentoring'] },
  ],
  'Higher Secondary (Std 11–12)': [
    { day: 'Monday', periods: ['Physics / Accountancy', 'Chemistry / Economics', 'Mathematics / Bio', 'English', 'CS / Elective', 'Practical'] },
    { day: 'Tuesday', periods: ['Mathematics / Bio', 'Physics / Accountancy', 'English', 'Chemistry / B.St.', 'PE / Elective', 'Lab'] },
    { day: 'Wednesday', periods: ['Chemistry / Economics', 'Mathematics / Bio', 'Physics / Accountancy', 'English', 'Seminar', 'Library'] },
    { day: 'Thursday', periods: ['Physics / Accountancy', 'English', 'Chemistry / Economics', 'Mathematics / Bio', 'Practical', 'Counselling'] },
    { day: 'Friday', periods: ['Mathematics / Bio', 'Chemistry / B.St.', 'Physics / Accountancy', 'English', 'Mock Test', 'Sports'] },
  ],
};

export const MOCK_EXAMINATIONS = [
  { id: 'ex-1', examTitle: 'Term 1 Assessment (Placeholder)', standard: 'Std 10', subject: 'Mathematics (041)', date: 'TBD (Placeholder)', time: '09:00 AM – 12:00 PM', reportingTime: '08:30 AM', hall: 'Hall A' },
  { id: 'ex-2', examTitle: 'Term 1 Assessment (Placeholder)', standard: 'Std 10', subject: 'Science (086)', date: 'TBD (Placeholder)', time: '09:00 AM – 12:00 PM', reportingTime: '08:30 AM', hall: 'Hall A' },
  { id: 'ex-3', examTitle: 'Term 1 Assessment (Placeholder)', standard: 'Std 12', subject: 'Physics / Accountancy', date: 'TBD (Placeholder)', time: '09:00 AM – 12:00 PM', reportingTime: '08:30 AM', hall: 'Hall B' },
];

export const MOCK_WEEKLY_TESTS = [
  { id: 'wt-1', standard: 'Std 6–8', subject: 'Mathematics Formative Quiz', day: 'Every Friday', duration: '45 mins', syllabus: 'Current Weekly Module' },
  { id: 'wt-2', standard: 'Std 9–10', subject: 'Science & Math Practice Test', day: 'Every Saturday', duration: '60 mins', syllabus: 'Cumulative Chapter Review' },
  { id: 'wt-3', standard: 'Std 11–12', subject: 'Stream Subject Evaluation', day: 'Alternate Saturdays', duration: '90 mins', syllabus: 'Board Pattern Practice' },
];

export const MOCK_PTM_SCHEDULE = [
  { id: 'ptm-1', wing: 'Primary Wing (Std 1–5)', date: 'TBD (Placeholder)', slot: '09:00 AM – 12:30 PM', venue: 'Respective Classrooms' },
  { id: 'ptm-2', wing: 'Secondary Wing (Std 6–10)', date: 'TBD (Placeholder)', slot: '09:30 AM – 01:00 PM', venue: 'Respective Classrooms' },
  { id: 'ptm-3', wing: 'Higher Secondary (Std 11–12)', date: 'TBD (Placeholder)', slot: '10:00 AM – 01:30 PM', venue: 'Senior Block Seminar Hall' },
];

export const MOCK_DOWNLOAD_FORMS = [
  { id: 'frm-1', title: 'Duplicate SSC / HSC Marksheet Application Form', category: 'Records', format: 'PDF' },
  { id: 'frm-2', title: 'Leaving Certificate (LC / TC) Requisition Form', category: 'Records', format: 'PDF' },
  { id: 'frm-3', title: 'Medical & General Leave Application Format', category: 'Leave', format: 'PDF' },
  { id: 'frm-4', title: 'Transport & Bus Route Request Form', category: 'Campus', format: 'PDF' },
];

export const MOCK_ADMIN_APPLICATIONS = [
  {
    id: 'ADM-2026-1041',
    studentName: 'Aarav Sandeep Mehta',
    applyingStandard: 'Std. 6',
    stream: 'General',
    guardianName: 'Sandeep Mehta',
    guardianPhone: '+91 98XXX X1223',
    previousSchool: 'Vidya Mandir Public School (Sample)',
    submittedAt: '2026-11-28',
    status: 'Under Review',
    documents: [
      { name: 'Birth Certificate.pdf', verified: true },
      { name: 'Previous Report Card.pdf', verified: true },
      { name: 'Transfer Certificate.pdf', verified: false },
    ],
    remarks: 'Awaiting original Transfer Certificate verification at counter.',
  },
  {
    id: 'ADM-2026-1042',
    studentName: 'Ananya Rajesh Joshi',
    applyingStandard: 'Std. 11',
    stream: 'Science',
    guardianName: 'Rajesh Joshi',
    guardianPhone: '+91 98XXX X4410',
    previousSchool: 'St. Xavier High School (Sample)',
    submittedAt: '2026-11-29',
    status: 'Submitted',
    documents: [
      { name: 'Std 10 Pre-Board Marksheet.pdf', verified: true },
      { name: 'Passport Photo.jpg', verified: true },
    ],
    remarks: '',
  },
  {
    id: 'ADM-2026-1038',
    studentName: 'Kabir Vikram Nair',
    applyingStandard: 'Std. 2',
    stream: 'Primary',
    guardianName: 'Vikram Nair',
    guardianPhone: '+91 97XXX X8821',
    previousSchool: 'Little Blossoms Academy (Sample)',
    submittedAt: '2026-11-25',
    status: 'Approved',
    documents: [
      { name: 'Birth Certificate.pdf', verified: true },
      { name: 'Address Proof.pdf', verified: true },
    ],
    remarks: 'Interaction completed. Seat allotment approved.',
  },
];

export const MOCK_ADMIN_REQUESTS = [
  {
    id: 'REQ-2026-0312',
    requestType: 'Duplicate SSC Marksheet Request',
    studentName: 'Rohan Deshpande',
    grNumber: 'GR-5524',
    standard: 'Std. 10 (Alumni)',
    academicYear: '2023–24',
    status: 'Submitted',
    reason: 'Original marksheet misplaced during college relocation.',
    remarks: '',
  },
  {
    id: 'REQ-2026-0309',
    requestType: 'Duplicate Leaving Certificate Request',
    studentName: 'Meera Kulkarni',
    grNumber: 'GR-4910',
    standard: 'Std. 8',
    academicYear: '2024–25',
    status: 'Under Review',
    reason: 'Required for family transfer to Pune.',
    remarks: 'Registry verification in progress.',
  },
  {
    id: 'REQ-2026-0304',
    requestType: 'General Leave Request',
    studentName: 'Ishaan Verma',
    grNumber: 'GR-6102',
    standard: 'Std. 7',
    academicYear: '2025–26',
    status: 'Approved',
    reason: 'Family wedding out of station (4 days).',
    remarks: 'Approved by Class Mentor.',
  },
];
