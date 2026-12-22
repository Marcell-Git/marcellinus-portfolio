import rsudHome from './assets/screens/rsud-home.webp';
import rsudInpatient from './assets/screens/rsud-inpatient.webp';
import rsudFlow from './assets/screens/rsud-flow.webp';
import rsudPhone from './assets/screens/rsud-phone.webp';
import wbsHome from './assets/screens/wbs-home.webp';
import wbsForm from './assets/screens/wbs-form.webp';
import wbsTrack from './assets/screens/wbs-track.webp';
import wbsAdmin from './assets/screens/wbs-admin.webp';
import aquaDashboard from './assets/screens/aquatrack-dashboard.webp';
import aquaSchedule from './assets/screens/aquatrack-schedule.webp';
import aquaFinances from './assets/screens/aquatrack-finances.webp';
import aquaMember from './assets/screens/aquatrack-member.webp';
import aquaProgress from './assets/screens/aquatrack-progress.webp';
import aquaPhone from './assets/screens/aquatrack-phone.webp';
import villageHome from './assets/screens/village-home.webp';
import villageFinances from './assets/screens/village-finances.webp';
import villageComplaint from './assets/screens/village-complaint.webp';
import villagePhone from './assets/screens/village-phone.webp';

const code = (frontend, backend, frontendLabel = 'Frontend code') => [
  { label: frontendLabel, href: frontend },
  { label: 'Backend code', href: backend },
];

// Projects with their own page at /projects/<slug>. A new slug also has to be
// added to PROJECT_PAGES in vite.config.js so its address works after a build.
// `color` fills the thumbnail and the top of the page; `dark` means white text.
export const projects = [
  {
    slug: 'rsud-bagas-waras',
    title: 'RSUD Bagas Waras website',
    short: 'The official website of the hospital in Klaten where I work.',
    desc: 'The official website of RSUD Bagas Waras, a hospital in Klaten. Visitors use it to find services, announcements and public information.',
    madeFor: 'RSUD Bagas Waras, Klaten',
    role: 'IT staff',
    tech: 'React, Laravel, MySQL, Tailwind CSS',
    links: [{ label: 'Visit the website', href: 'https://rsud-bagaswaras.klaten.go.id' }],
    color: '#0b6f82',
    dark: true,
    phone: rsudPhone,
    screens: [
      { name: 'Home page', text: 'Hospital news up front, with quick links to registration, complaints and patient surveys.', image: rsudHome },
      { name: 'Inpatient care', text: 'Each service has its own page explaining what it offers.', image: rsudInpatient },
      { name: 'Service flow', text: 'Shows patients the steps of a visit before they come in.', image: rsudFlow },
    ],
  },
  {
    slug: 'klaten-whistleblowing',
    title: 'Klaten whistleblowing system',
    short: 'Complaints and suggestions for the Klaten government.',
    desc: 'A Klaten government website for sending complaints and suggestions, then tracking what happens to them. This is the version I built during my internship.',
    madeFor: 'Klaten local government',
    role: 'Intern at Diskominfo Klaten',
    tech: 'React, Laravel, MySQL, Tailwind CSS',
    // No site link: the live site has since been redesigned
    links: code('https://github.com/Marcell-Git/Frontend-WBS', 'https://github.com/Marcell-Git/Backend-WBS'),
    color: '#2a55c0',
    dark: true,
    screens: [
      { name: 'Home page', text: 'Explains the service and leads straight to a report.', image: wbsHome },
      { name: 'Report form', text: 'Choose a category, describe the case and add who was involved.', image: wbsForm },
      { name: 'Report tracking', text: 'Enter the report code to see its status.', image: wbsTrack },
      { name: 'Admin dashboard', text: 'Staff follow every report, from checking to finished.', image: wbsAdmin },
    ],
  },
  {
    slug: 'aquatrack',
    title: 'AquaTrack',
    short: 'My thesis project: running a swimming club from one place.',
    desc: 'A web app for a swimming club. Admins manage schedules, attendance, payments and reports, while members follow their own training and bills.',
    madeFor: 'My thesis at Atma Jaya Yogyakarta University',
    role: 'Frontend and backend',
    tech: 'React, Laravel, Firebase',
    links: [], // the repositories are private
    note: 'The names and numbers in these screens are sample data.',
    color: '#b9e0f5',
    phone: aquaPhone,
    phoneText: 'Members can check their attendance, bills and swimming progress from their phone.',
    screens: [
      { name: 'Admin dashboard', text: 'Members, coaches and money at a glance.', image: aquaDashboard },
      { name: 'Schedule', text: 'Weekly sessions with their coach and swimmers, filtered by day or package.', image: aquaSchedule },
      { name: 'Finances', text: 'Income and expenses over six months, with a PDF report for each month.', image: aquaFinances },
      { name: 'Member home', text: 'Members see their package, bill, attendance and progress in each stroke.', image: aquaMember },
      { name: 'Training progress', text: 'After a session, the coach leaves a score and a note for the member.', image: aquaProgress },
    ],
  },
  {
    slug: 'village-website',
    title: 'Village website',
    short: 'News, open finances and complaints for a neighbourhood in Klaten.',
    desc: 'A public website for a neighbourhood in Klaten, plus tools for resident records, cash dues, inventory, activity schedules and financial reports.',
    madeFor: 'RT 26 Tegalyoso, Klaten',
    role: 'Frontend and backend',
    tech: 'Go, React, PostgreSQL',
    links: code('https://github.com/Marcell-Git/Frontend-website-desa', 'https://github.com/Marcell-Git/Backend-website-desa'),
    note: 'The numbers in these screens are sample data.',
    color: '#f5b086',
    phone: villagePhone,
    screens: [
      { name: 'Home page', text: 'Announcements, news, rules and reports in one place.', image: villageHome },
      { name: 'Finance report', text: 'Cash, dues and spending, open to every resident.', image: villageFinances },
      { name: 'Complaints', text: 'Residents write to the board and can attach proof.', image: villageComplaint },
    ],
  },
];

export const moreProjects = [
  {
    title: 'Cinema ticketing',
    desc: 'Book seats, order food and pay online. Admins manage movies, showtimes and transaction reports.',
    tech: 'React, Laravel, MySQL, Bootstrap',
    links: code('https://github.com/Marcell-Git/Bioskop_Frontend', 'https://github.com/rendyputrayana/backendp3l'),
  },
  {
    title: 'ReUseMart',
    desc: 'A second-hand marketplace on web and mobile, with separate access for buyers, consignors, customer service, warehouse staff and owners.',
    tech: 'React, Laravel, .NET, MySQL',
    links: code('https://github.com/Agplhh/Frontendp3l', 'https://github.com/Agplhh/Backendp3l'),
  },
  {
    title: 'FinTrack',
    desc: 'A personal finance web app for recording and tracking daily expenses.',
    tech: 'Next.js, Node.js, PostgreSQL',
    links: code('https://github.com/Marcell-Git/frontend-fintrack', 'https://github.com/Marcell-Git/backend-fintrack'),
  },
  {
    title: 'Gym app',
    desc: 'Book trainer sessions and rent equipment, with payments and real-time availability. My capstone project.',
    tech: 'Flutter, Laravel, MySQL',
    links: code('https://github.com/AndreasKuncoro11788/2_B_Gym', 'https://github.com/Marcell-Git/API_Gym', 'App code'),
  },
];
