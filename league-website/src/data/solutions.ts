export interface Capability {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface SolutionDetail {
  whatIsIt: string;
  whatItSolves: string[];
  whatWeCanBuild: string[];
  typicalApplications: string[];
  technicalCapabilities: string[];
}

export const SOLUTIONS_INTRO = {
  eyebrow: 'Engineering Capabilities',
  heading: 'WHAT WE BUILD',
  subtitle:
    'From intelligent software to physical machines, LEAGUE combines engineering disciplines to turn complex requirements into working products.',
  crossDisciplineTitle: 'Cross-disciplinary by design',
  crossDisciplineText:
    'These capabilities are not separate offerings. LEAGUE assembles the combination of disciplines required to engineer the complete solution — AI + Vision + Hardware + Software in a single engagement.',
  ctaLabel: 'Discuss your project',
};

export const CAPABILITIES: Capability[] = [
  {
    id: 'ai-automation',
    number: '01',
    title: 'AI and Automation',
    description:
      'Machine learning, predictive analytics, computer vision, and intelligent automation built around the actual problem rather than a generic AI stack.',
    tags: ['Machine Learning', 'LLMs', 'Computer Vision', 'Automation'],
    icon: 'cpu',
  },
  {
    id: 'software',
    number: '02',
    title: 'Software',
    description:
      'Custom software, web applications and data platforms engineered for real-world use and maintainability.',
    tags: ['Web Apps', 'APIs', 'Databases', 'Cloud'],
    icon: 'code',
  },
  {
    id: 'mechanical',
    number: '03',
    title: 'Mechanical',
    description:
      'CAD design, mechanical systems engineering and custom machine development for precision industrial applications.',
    tags: ['CAD Design', 'Machine Design', 'Prototyping'],
    icon: 'wrench',
  },
  {
    id: 'robotics',
    number: '04',
    title: 'Robotics',
    description:
      'Custom automation machines, robotic systems and precision mechanical assemblies designed and built for industrial deployment.',
    tags: ['Industrial Robots', 'Motion Control', 'Automation'],
    icon: 'settings',
  },
  {
    id: 'iot',
    number: '05',
    title: 'IoT',
    description:
      'Connected hardware systems that monitor, control and report. From sensor networks to industrial machine monitoring.',
    tags: ['Sensors', 'Edge Computing', 'Monitoring', 'Control'],
    icon: 'wifi',
  },
  {
    id: '3d-printing',
    number: '06',
    title: '3D Printing',
    description:
      'Rapid additive manufacturing, functional prototyping and custom end-use enclosures and mechanical components.',
    tags: ['Rapid Prototyping', 'Additive Manufacturing', 'Custom Parts', 'Enclosures'],
    icon: 'layers',
  },
];

export const SOLUTION_DETAILS: Record<string, SolutionDetail> = {
  'ai-automation': {
    whatIsIt:
      'AI, machine learning and intelligent automation systems built around a specific business problem. LEAGUE engineers solutions trained on relevant data, integrated into existing systems and designed for production deployment.',
    whatItSolves: [
      'Repetitive manual classification and analysis tasks',
      'Pattern recognition in large datasets',
      'Predictive maintenance and anomaly detection',
      'Natural language interfaces for data access',
      'Intelligent process and workflow automation',
    ],
    whatWeCanBuild: [
      'Custom machine learning models trained on your data',
      'AI-powered data analysis and reporting systems',
      'Natural language processing and RAG pipelines',
      'Anomaly detection and predictive systems',
      'AI integrated into existing software or hardware',
    ],
    typicalApplications: [
      'Predictive maintenance for industrial machines',
      'Intelligent document processing',
      'Automated quality inspection',
      'Natural language database querying',
      'Real-time pattern detection',
    ],
    technicalCapabilities: [
      'Python / PyTorch / TensorFlow',
      'Custom model training and fine-tuning',
      'Edge AI deployment',
      'MLOps and model monitoring',
      'LLM integration and RAG systems',
    ],
  },
  software: {
    whatIsIt:
      'Custom software, web applications, APIs and data platforms engineered for specific operational requirements — not adapted from templates.',
    whatItSolves: [
      'Manual or paper-based processes that slow operations',
      'Disconnected systems that do not share data',
      'The need for a custom internal tool or platform',
      'Legacy systems that require modern interfaces',
      'The need for a technology product as the business itself',
    ],
    whatWeCanBuild: [
      'Web applications and dashboards',
      'REST APIs and integration middleware',
      'Internal operations tools',
      'Data management platforms',
      'Customer-facing software products',
    ],
    typicalApplications: [
      'Inventory and warehouse management systems',
      'Machine monitoring dashboards',
      'Custom ERP or CRM modules',
      'Data visualisation platforms',
      'Multi-tenant SaaS products',
    ],
    technicalCapabilities: [
      'Next.js / React / TypeScript',
      'Node.js / Python backends',
      'PostgreSQL / MySQL / MongoDB',
      'REST and GraphQL APIs',
      'Cloud deployment (AWS, GCP, Azure)',
    ],
  },
  mechanical: {
    whatIsIt:
      'Mechanical design, custom machine development and precision engineering for industrial applications.',
    whatItSolves: [
      'The need for a machine that does not exist off the shelf',
      'Manual processes that require mechanical precision',
      'Product development requiring physical prototyping',
      'Industrial operations that need custom mechanical solutions',
    ],
    whatWeCanBuild: [
      'Custom industrial machines',
      'Precision mechanical assemblies',
      'Enclosures and structural components',
      'Jigs, fixtures and tooling',
      'Prototype mechanical systems',
    ],
    typicalApplications: [
      'Automatic soldering and coating machines',
      'PCB inspection benches',
      'Custom production line equipment',
      'Precision measurement fixtures',
    ],
    technicalCapabilities: [
      '3D CAD design (SolidWorks, Fusion 360)',
      'FEA and structural analysis',
      'Prototyping and manufacturing drawings',
      'CNC machining coordination',
      'Materials selection and specification',
    ],
  },
  robotics: {
    whatIsIt:
      'Custom robotic and automation systems designed and built for specific manufacturing or industrial operations.',
    whatItSolves: [
      'Repetitive manual assembly or production tasks',
      'Precision operations that are inconsistent when done manually',
      'Production bottlenecks caused by manual processes',
      'The need for automation that does not fit standard off-the-shelf machines',
    ],
    whatWeCanBuild: [
      'Automatic soldering machines',
      'Automatic screw tightening machines',
      'Conformal coating automation',
      'Custom pick-and-place systems',
      'Precision motion control systems',
    ],
    typicalApplications: [
      'PCB assembly automation',
      'Electronic manufacturing',
      'Industrial production line automation',
      'Custom precision operations',
    ],
    technicalCapabilities: [
      'Mechanical design and CAD',
      'Motion control systems',
      'PLC and embedded control',
      'Servo and stepper motor systems',
      'IoT integration for data logging',
    ],
  },
  iot: {
    whatIsIt:
      'Connected hardware and software systems that monitor, control and report on physical assets, machines and environments.',
    whatItSolves: [
      'Manual data collection from machines or environments',
      'Lack of visibility into machine performance and uptime',
      'Disconnected equipment that cannot report status',
      'The need for remote monitoring or control',
    ],
    whatWeCanBuild: [
      'Custom hardware sensors and monitoring devices',
      'Machine uptime and performance monitoring systems',
      'Environmental monitoring networks',
      'Industrial equipment dashboards',
      'Edge computing nodes with cloud integration',
    ],
    typicalApplications: [
      'Machine uptime monitoring in manufacturing',
      'Energy consumption monitoring',
      'Production output tracking',
      'Environmental condition monitoring',
      'Predictive maintenance data collection',
    ],
    technicalCapabilities: [
      'Custom PCB design',
      'Microcontroller programming (ESP32, STM32)',
      'MQTT, Modbus, OPC-UA protocols',
      'LoRa, WiFi, Ethernet connectivity',
      'Time-series databases and dashboards',
    ],
  },
  '3d-printing': {
    whatIsIt:
      'Additive manufacturing and rapid prototyping services to turn CAD designs into functional physical parts, enclosures and custom tooling quickly.',
    whatItSolves: [
      'Slow turnaround times for traditional machining and tooling',
      'High upfront costs for low-volume custom parts',
      'Design validation bottlenecks during hardware iteration',
      'Complex geometries that are difficult to manufacture conventionally',
    ],
    whatWeCanBuild: [
      'Functional hardware prototypes and test rigs',
      'Custom device and sensor enclosures',
      'Production jigs, fixtures and assembly aids',
      'Low-volume end-use mechanical components',
    ],
    typicalApplications: [
      'IoT and embedded hardware housings',
      'Robotics end-effectors and brackets',
      'Rapid product design iterations',
      'Custom industrial fixtures and mounts',
    ],
    technicalCapabilities: [
      'FDM and SLA/Resin additive manufacturing',
      'Engineering polymers (PETG, ABS, ASA, Nylon, TPU)',
      'CAD-to-print design optimisation',
      'Dimensional tolerance verification',
      'Post-processing and hardware insert integration',
    ],
  },
};
