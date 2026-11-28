export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  eyebrow: 'About LEAGUE',
  heading: 'ENGINEERING WITH PURPOSE',
  intro:
    'LEAGUE Consultancy was founded to turn ideas and complex business challenges into practical, working technology solutions — handling the full stack from software to hardware.',
  ctaStripTitle: 'Small enough to care. Technical enough to build.',
  ctaStripSubtitle:
    'Structured to handle the complete product engineering process from first conversation to deployed system.',
  ctaLabel: 'Start a Conversation',
};

export const ABOUT_STATS: AboutStat[] = [
  { value: '2026', label: 'Founded' },
  { value: '9+', label: 'Engineering Disciplines' },
  { value: 'India', label: 'Headquartered' },
  { value: 'Worldwide', label: 'Clients Served' },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    title: 'Experienced Team',
    description:
      'Cross-disciplinary engineering capability spanning AI, software, computer vision, robotics, IoT and mechanical engineering.',
  },
  {
    number: '02',
    title: 'Faster Development',
    description:
      'A focused engineering approach designed to move ideas toward working systems efficiently — without compromising technical quality.',
  },
  {
    number: '03',
    title: 'Open Development',
    description:
      'Clients stay informed about progress, architectural decisions and technical developments throughout the build.',
  },
  {
    number: '04',
    title: 'Complete Engineering',
    description:
      'Problem → Design → Software → AI → Hardware → Deployment → Support. LEAGUE handles the complete product, not just one layer.',
  },
];
