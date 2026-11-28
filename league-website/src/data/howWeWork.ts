export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FormulaPart {
  label: string;
  sub: string;
}

export const HOW_WE_WORK_HEADER = {
  eyebrow: 'Our Approach',
  headingLine1: 'WE ENGINEER',
  headingLine2: 'BEFORE WE BUILD.',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'UNDERSTAND',
    description:
      'We start by understanding the business objective — not just the feature request. What problem does the client actually need to solve?',
  },
  {
    number: '02',
    title: 'ENGINEER',
    description:
      'Technical possibilities are evaluated internally. We identify the right stack, architecture and approach before committing to a direction.',
  },
  {
    number: '03',
    title: 'PROPOSE',
    description:
      'A clear, fixed proposal is presented — covering scope, approach, timeline and cost. No ambiguity.',
  },
  {
    number: '04',
    title: 'BUILD',
    description:
      'Development begins with transparent communication. Clients stay informed about progress, decisions and technical developments.',
  },
  {
    number: '05',
    title: 'VALIDATE',
    description:
      'The system is tested against real-world conditions — not just unit tests. Edge cases, failure modes and performance are all evaluated.',
  },
  {
    number: '06',
    title: 'DEPLOY',
    description:
      "Deployment is handled end-to-end. The system goes live in the client's actual environment.",
  },
  {
    number: '07',
    title: 'SUPPORT',
    description:
      'Continued maintenance and support after deployment. The relationship does not end at launch.',
  },
];

export const ENGINEERING_FORMULA = {
  title: 'Our Engineering Formula',
  parts: [
    {
      label: 'Problem',
      sub: 'Client requirement or business challenge',
    },
    {
      label: 'Engineering',
      sub: 'Technical analysis and architectural design',
    },
    {
      label: 'Technology',
      sub: 'AI · Software · Hardware · Mechanical',
    },
  ] as FormulaPart[],
  result: {
    label: 'Working Product',
    sub: 'A practical, deployed technology system built around the actual long-term objective.',
  },
  philosophy:
    'LEAGUE does not simply convert a requirement into code. The engineering process starts before a single line is written.',
};
