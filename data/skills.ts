export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'IT Support',
    skills: [
      'Maintenance Jaringan',
      'Hardware',
      'Troubleshooting',
      'Software Testing',
      'Monitoring Sistem',
      'SAP Monitoring (Spreadsheets)',
      'GLPI Ticketing',
      'Microsoft Excel',
    ],
  },
  {
    title: 'Mobile Development',
    skills: ['Flutter', 'Dart', 'Kotlin', 'Android'],
  },
  {
    title: 'Web Development',
    skills: [
      'PHP',
      'Laravel',
      'JavaScript',
      'HTML',
      'CSS',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Backend & Database',
    skills: [
      'Firebase',
      'MySQL',
      'PostgreSQL',
      'Supabase',
      'REST API',
      'SQL',
    ],
  },
  {
    title: 'Software Engineering',
    skills: [
      'OOP',
      'CRUD',
      'API Integration',
      'Debugging',
      'Functional Testing',
      'UAT',
      'RAD',
      'Waterfall',
    ],
  },
  {
    title: 'Tools & System Design',
    skills: [
      'Git',
      'GitHub',
      'GitLab',
      'Android Studio',
      'Visual Studio Code',
      'Laragon',
      'Figma',
      'Draw.io',
      'UML',
    ],
  },
];
