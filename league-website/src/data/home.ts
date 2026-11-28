export interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  image: string;
  ctaLabel: string;
  ctaTo: string;
}

export const HOME_CAROUSEL_SLIDES: HeroSlide[] = [
  {
    id: 'ai-automation',
    tag: '01 · AI and Automation',
    title:
      'Custom AI, Computer Vision, and Automated Workflows Built for Real-World Operations',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore AI & Automation',
    ctaTo: '/solutions?service=ai-automation',
  },
  {
    id: 'software',
    tag: '02 · Software',
    title:
      'Full-Stack Platforms, Cloud Backends, and Real-Time Dashboards Engineered for Scale',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore Software',
    ctaTo: '/solutions?service=software',
  },
  {
    id: 'mechanical',
    tag: '03 · Mechanical',
    title:
      'Precision CAD, Structural Design, and Production-Ready Hardware Assemblies',
    image:
      'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore Mechanical',
    ctaTo: '/solutions?service=mechanical',
  },
  {
    id: 'robotics',
    tag: '04 · Robotics',
    title:
      'Autonomous Mechatronics, Motion Control, and Intelligent Robotic Systems',
    image:
      'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore Robotics',
    ctaTo: '/solutions?service=robotics',
  },
  {
    id: 'iot',
    tag: '05 · IoT',
    title:
      'Connected Sensors, Edge Telemetry, and Real-Time Industrial Monitoring',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore IoT',
    ctaTo: '/solutions?service=iot',
  },
  {
    id: '3d-printing',
    tag: '06 · 3D Printing',
    title:
      'Rapid Additive Prototyping, Custom Fixtures, and Low-Volume Functional Parts',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80',
    ctaLabel: 'Explore 3D Printing',
    ctaTo: '/solutions?service=3d-printing',
  },
];

export const HOME_HERO = {
  eyebrow: 'LEAGUE CONSULTANCY · AI · SOFTWARE · ROBOTICS · ENGINEERING',
  headlineTop: 'HAVE A PROBLEM?',
  headlineAccent: "LET'S ENGINEER",
  headlineBottom: 'THE SOLUTION.',
  subtitle:
    'LEAGUE Consultancy turns ideas and complex business challenges into practical technology solutions — from software and AI to robotics, automation, IoT and mechanical engineering.',
  primaryCta: "Have a Problem? Let's Talk.",
  secondaryCta: 'Explore Our Work',
};

export const HOME_PROOF_METRICS = [
  {
    before: '8–10 MIN',
    after: '3–5 SEC',
    label: 'Warehouse Product Search',
    tag: 'Computer Vision',
  },
  {
    before: '1 IMAGE',
    after: 'ATTENDANCE',
    label: 'Classroom Attendance',
    tag: 'AI & Vision',
  },
  {
    before: 'MANUAL LOGS',
    after: 'IIoT REAL-TIME',
    label: 'Machine Uptime Monitoring',
    tag: 'IoT / Embedded',
  },
];

export const HOME_PROCESS_STEPS = [
  '01 Understand',
  '02 Engineer',
  '03 Propose',
  '04 Build',
  '05 Validate',
  '06 Deploy',
  '07 Support',
];

export const HOME_HIGHLIGHTS = {
  processEyebrow: 'How We Work',
  processTitle: 'From first conversation to deployed system.',
  processDescription:
    'Every engagement follows a structured seven-stage engineering lifecycle — clear scope, transparent progress, real-world validation, and continued post-launch support.',
  processCta: 'See Our Process',
  aboutEyebrow: 'About LEAGUE',
  aboutTitle: 'Small enough to care. Technical enough to build.',
  aboutDescription:
    'Headquartered in Ahmedabad and serving clients worldwide, LEAGUE assembles AI, software, robotics, and hardware engineering under one roof.',
  aboutCta: 'About LEAGUE',
};

export const HOME_CTA = {
  title: 'Have an engineering challenge or product idea?',
  subtitle:
    'Tell us what you are building and we will map out a clear, practical path from concept to production.',
  buttonLabel: 'Start a Conversation',
};
