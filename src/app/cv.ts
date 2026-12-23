/**
 * Contents of the CV. Everything on the page (and in the exported PDF) comes from here:
 * add, remove or reorder entries in the arrays and the page follows.
 */

import { calcolaEta } from './cv-date';

/** Birth date (months start from 0: 0 = January). The age on the page is computed from it. */
export const DATA_NASCITA = new Date(1994, 0, 17);

/** Countries with a flag (drawn in flag.component.ts) */
export type Paese =
  'IT'
  | 'IE'
  | 'ES'
  | 'GB'
  | 'GI'
  | 'FR'
  | 'DE'
  | 'NL'
  | 'BE'
  | 'AT'
  | 'PL'
  | 'UA'
  | 'RU'
  | 'PT'
  | 'CH'
  | 'SE'
  | 'NO'
  | 'DK'
  | 'FI'
  | 'GR'
  | 'US'
  | 'CA'
  | 'MX'
  | 'BR'
  | 'TR'
  | 'AE'
  | 'IN'
  | 'CN'
  | 'JP'
  | 'KR'
  | 'AU';

export interface Luogo {
  testo: string;
  /** Flags shown before the place, in order */
  paesi: Paese[];
}

export interface Link {
  testo: string;
  href: string;
}

/** An entry of experience, certifications, projects or recognition: same shape for all */
export interface Voce {
  organizzazione: string;
  /** Short line under the organization, e.g. the business sector */
  settore: string;
  ruolo: string;
  periodo?: string;
  luogo?: Luogo;
  link?: Link;
  /** A paragraph... */
  descrizione?: string;
  /** ...and/or a bullet list */
  punti?: string[];
  tecnologie?: string[];
}

/** An emoji with its meaning (read by screen readers and shown as a tooltip) */
export interface Simbolo {
  emoji: string;
  significato: string;
}

export interface Contatto {
  etichetta: string;
  valore: string;
  href?: string;
}

export interface Cv {
  nome: string;
  /** One role per line: each line is never split, wherever the page or the PDF wraps */
  titolo: string[];
  foto: string;
  luogo: Luogo;
  contatti: Contatto[];
  banner: { titolo: string; sottotitolo: string };
  profilo: string[];
  citazione: string;
  /** Personal interests, right after the experience: same shape as an experience */
  interessi: Voce[];
  esperienze: Voce[];
  formazione: {
    ente: string;
    periodo: string;
    titolo: string;
    voto?: string;
    /** Flags of the countries, shown first (zero, one or more) */
    paesi: Paese[];
    /** Emoji of the place, shown after the flags (e.g. the elephant of Catania); pick one from emoji.ts */
    simbolo: Simbolo;
  }[];
  certificazioni: Voce[];
  lingue: { lingua: string; livello: string; paese: Paese }[];
  hobby: {
    categoria: string;
    /** Icon before the category; pick one from emoji.ts */
    simbolo: Simbolo;
    /** Optional flags (e.g. where you compete) */
    paesi: Paese[];
    voci: string[];
  }[];
}

export const CV: Cv = {
  nome: 'Ciccotta Andrea',
  titolo: ['Software architect', 'Full-stack developer'],
  foto: 'photo.jpg',
  luogo: { testo: 'Catania, Italy', paesi: ['IT'] },
  contatti: [
    { etichetta: 'Age', valore: `${calcolaEta(DATA_NASCITA)} years old` },
    { etichetta: 'Mobile', valore: '+39 3517055908', href: 'tel:+393517055908' },
    { etichetta: 'Email', valore: 'ciccottandrea@gmail.com', href: 'mailto:ciccottandrea@gmail.com' },
    { etichetta: 'LinkedIn', valore: 'linkedin.com/in/ciccottandrea', href: 'https://www.linkedin.com/in/ciccottandrea' },
    { etichetta: 'GitHub', valore: 'github.com/cicco94', href: 'https://github.com/cicco94' },
    { etichetta: 'Portfolio', valore: 'https://nextnstream.web.app/', href: 'https://nextnstream.web.app/' }
  ],
  banner: { titolo: 'JAVA SPRING • TYPESCRIPT • JAVASCRIPT', sottotitolo: 'Microservices for distributed systems • Modern web' },

  profilo: [
    'Software architect with international experience in software development and specialized in the Java spring ecosystem. Passionate about technology and building scalable solutions, with experience in international teams and complex technical environments. Focused on continuous improvement, code quality, and learning new technologies. Background in backend development, data processing and management, distributed systems, and enterprise applications.',
  ],
  citazione: 'Do the best you can until you know better. Then when you know better, do better.',

  interessi: [
    {
      organizzazione: 'score-agent',
      settore: 'AI agentic engineering',
      ruolo: 'AI agentic engineering - score-agent, a leaderboard AI agent',
      descrizione: 'An AI agent that answers leaderboard questions in the chat of NextNStream, my micro-frontend platform.',
      tecnologie: [
        'Java', 'Spring AI', 'Tool calling', 'Claude (Anthropic API)', 'Ollama', 'Qwen3', 'Hugging Face', 'MongoDB Atlas',
        'OpenTelemetry', 'Grafana', 'Google Cloud Run', 'Docker',
        'Micro-frontends', 'Angular', 'Native Federation', 'TypeScript'
      ],
    },
  ],

  esperienze: [
    {
      organizzazione: 'BVGroup',
      settore: 'Enterprise technology & payment systems',
      ruolo: 'Java Spring Developer & Software architect at BVGroup - Payment systems',
      periodo: '2020 – 2026',
      luogo: { testo: 'Gibraltar', paesi: ['GI', 'ES'] },
      descrizione: 'I designed and built backend services for payments, fraud prevention, reporting and regulatory compliance on a high-traffic, multi-brand digital payments platform. I owned the payment processing flow that routes each customer payment method through a chain of regulatory and fraud checks, handling 10 to 100 payments per minute with sharp peaks during high-traffic events, so that every transaction is correctly approved or rejected. I made architectural decisions on the event-driven, distributed processing behind these flows, and implemented compliance rules for a dozen of regulated markets, including the UK, Gibraltar, Ireland, Germany, Ontario and India, together with customer protection controls required by regulators, such as spending limits. I ran these services on the cloud in containers, delivered through automated CI/CD pipelines, and improved their reliability with unit and integration tests and with monitoring dashboards and alerts on the critical payment flows, which made production issues visible and resolved much faster. I kept payment and compliance data correct, traceable and audit-ready across relational and non-relational databases, supporting regulatory audits in several jurisdictions. I worked in an international team of 4 to 7 engineers, owned a dozen of microservices end to end including on-call support for business-critical systems, helped onboard and mentor new team members, and collaborated with product and compliance stakeholders from requirements to production.',
      tecnologie: [
        'Java Spring', 'Google Cloud Platform (GCP)', 'Kubernetes', 'Docker', 'Kafka', 'Oracle SQL', 'Relational Databases', 'MongoDB', 'NoSQL',
        'CI/CD', 'Software Observability', 'Grafana', 'Maven', 'Git', 'JUnit', 'Testing'
      ],
    },
    {
      organizzazione: 'Alveo Technology',
      settore: 'Cloud-based financial data management',
      ruolo: 'React.js Developer at Alveo Technology - Financial data management platform',
      periodo: '2019 – 2020',
      luogo: { testo: 'London, United Kingdom', paesi: ['GB'] },
      descrizione: 'Developed and maintained web applications for a cloud-based financial data management platform. Built responsive, user-friendly interfaces that make complex financial data easy to browse, read and manage. Implemented new features and improved existing components. Integrated frontend components with REST APIs and backend services. Collaborated closely with backend developers and the wider team to deliver scalable, maintainable solutions for complex financial data requirements.',
      tecnologie: ['React.js', 'Typescript', 'JavaScript', 'JSON', 'SCSS', 'HTML5'],
    },
    {
      organizzazione: 'Xacria',
      settore: 'Telecommunications software',
      ruolo: 'Angular Developer at Xacria - Telecommunications data management platform',
      periodo: '2018 – 2019',
      luogo: { testo: 'Catania, Italy', paesi: ['IT'] },
      descrizione: 'Developed and maintained web applications for telecommunications software. Built responsive, user-friendly interfaces for complex, data-heavy workflows. Integrated the frontend with REST APIs and backend microservices. Implemented new features and improvements to existing applications. Collaborated with backend developers and the wider team to deliver reliable, maintainable solutions for complex business requirements.',
      tecnologie: ['Angular', 'Typescript', 'JavaScript', 'JSON', 'SCSS', 'HTML5'],
    },
  ],

  formazione: [
    {
      ente: 'University of Catania', periodo: '2016 – 2018', titolo: 'MSc in Data Science', voto: '110L/110',
      paesi: ['IT'], simbolo: { emoji: '🐘', significato: 'Elephant, symbol of Catania' },
    },
    {
      ente: 'University of Catania', periodo: '2012 – 2016', titolo: 'BSc in Computer Science',
      paesi: ['IT'], simbolo: { emoji: '🐘', significato: 'Elephant, symbol of Catania' },
    },
    {
      ente: 'Trinity College Dublin', periodo: '2011', titolo: 'English Language Certification',
      paesi: ['IE'], simbolo: { emoji: '☘️', significato: 'Shamrock, symbol of Dublin' },
    },
  ],

  certificazioni: [
    {
      organizzazione: 'Trinity College Dublin',
      settore: 'B1 English Certification',
      ruolo: 'B1 English Certification',
      periodo: 'November 2011',
      luogo: { testo: 'Dublin, Ireland', paesi: ['IE'] },
      descrizione: 'English language certification obtained through Trinity College Dublin.',
    },
  ],

  lingue: [
    { lingua: 'Italian', livello: 'Native', paese: 'IT' },
    { lingua: 'English', livello: 'Full professional proficiency', paese: 'GB' },
  ],

  hobby: [
    {
      categoria: 'Sport', simbolo: { emoji: '🥋', significato: 'Martial arts' }, paesi: [],
      voci: ['Blue-belt Brazilian Jiu-Jitsu — AJP Master 1 competitor', 'Brown-belt Traditional Jiu-Jitsu'],
    },
    {
      categoria: 'Gaming', simbolo: { emoji: '🎮', significato: 'Gaming' }, paesi: [],
      voci: ['Magic: The Gathering Arena — Platinum 3 on Standard Bo3', 'Platinum trophies on games such as Skyrim'],
    },
  ],
};
