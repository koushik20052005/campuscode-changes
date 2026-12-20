import campuscodeLogoMark from '../assets/campuscode-logo-mark.png';

export const rounds = [
  { id: '01', name: 'Round 1 · Recreate', status: 'Completed', date: '6 Nov 2026 · 10:00 PM', note: 'Recreate the CampusCode student flow faithfully: dashboard, login, register and student dashboard. Frontend only; mock data is fine.', submitted: true, ended: true },
  { id: '02', name: 'Round 2 · New UI', status: 'Live', date: '8 Nov 2026 · 10:00 PM', note: 'Create a new interface for the CampusCode participant dashboard. Keep it responsive, clear and focused on the student experience.', submitted: false, deadline: '2026-11-08T22:00:00+05:30', ended: false },
];

// OpenVerse '26 demo rounds (fake data for the student briefing demo).
export const openverseRounds = [
  {
    id: '01',
    name: 'Round 1 · Idea',
    status: 'Live',
    date: '24–26 Dec 2026',
    note: 'Submit your idea: the problem you are solving, your proposed solution, and the tech stack you plan to use. Only selected teams advance to Round 2.',
    submitted: false,
    deadline: '2026-12-26T23:59:00+05:30',
    ended: false,
    deliverable: 'Idea submission',
  },
  {
    id: '02',
    name: 'Round 2 · PPT / Prototype',
    status: 'Upcoming',
    date: '27–29 Dec 2026',
    note: 'Selected teams submit a presentation and a working prototype of their idea.',
    submitted: false,
    deadline: '2026-12-29T23:59:00+05:30',
    ended: false,
    upcoming: true,
    deliverable: 'PPT + prototype link',
  },
  {
    id: '03',
    name: 'Round 3 · Demo',
    status: 'Upcoming',
    date: '30 Dec 2026 – 1 Jan 2027',
    note: 'Finalists demo their working product. Winners announced on 2 Jan 2027.',
    submitted: false,
    deadline: '2027-01-01T23:59:00+05:30',
    ended: false,
    upcoming: true,
    deliverable: 'Live demo + repository',
  },
];

export const openverseTeam = [
  { name: 'Piyush Pal', role: 'Team Leader · You', initials: 'PP', you: true },
  { name: 'Ananya Sharma', role: 'Frontend Developer', initials: 'AS' },
  { name: 'Rohan Verma', role: 'Backend Developer', initials: 'RV' },
  { name: 'Sneha Reddy', role: 'UI/UX Designer', initials: 'SR' },
];

// Frontend preview of events linked to the current student's workspace.
// Keep discoverable opportunities in Explore, never in this participation list.
export const myEvents = [
  {
    id: 'openverse-26',
    name: 'OpenVerse ’26',
    organiser: 'CampusCode',
    banner: campuscodeLogoMark,
    registration: 'Confirmed',
    status: 'Ongoing',
    team: 'Pixel Forge · 4 members',
    progress: 'Round 1 · Idea submission opens 24 Dec',
    href: '/events/openverse-26',
  },
  {
    id: 'rebuild-26',
    name: 'ReBuild ’26',
    organiser: 'CampusCode',
    banner: campuscodeLogoMark,
    registration: 'Confirmed',
    status: 'Ongoing',
    team: 'Individual entry',
    progress: 'Round 2 · Submission pending',
    href: '/events/rebuild-26',
  },
];
