/**
 * Contents of the CV. Everything on the page (and in the exported PDF) comes from here:
 * add, remove or reorder entries in the arrays and the page follows.
 */

/** Countries with a flag (see flag.component.ts). Add a code there to use a new one. */
export type Paese = 'IT' | 'ES' | 'GB' | 'IE' | 'GI';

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

export interface Contatto {
  etichetta: string;
  valore: string;
  href?: string;
}

export interface Cv {
  nome: string;
  titolo: string;
  foto: string;
  luogo: Luogo;
  contatti: Contatto[];
  banner: { titolo: string; sottotitolo: string };
  profilo: string[];
  citazione: string;
  esperienze: Voce[];
  formazione: { ente: string; periodo: string; titolo: string; voto?: string }[];
  competenze: { area: string; voci: string[] }[];
  certificazioni: Voce[];
  progetti: Voce[];
  lingue: { lingua: string; livello: string; paese: Paese }[];
  riconoscimenti: Voce[];
  hobby: { categoria: string; voci: string[] }[];
  puntiDiForza: string[];
}

export const CV: Cv = {
  nome: 'Andrea Ciccotta',
  titolo: 'Software Engineer / Full Stack Developer',
  foto: 'photo.jpg',
  luogo: { testo: 'Catania, Italy', paesi: ['IT'] },
  contatti: [
    { etichetta: 'Date of birth', valore: '17 January 1994' },
    { etichetta: 'Mobile', valore: '+39 3517055908', href: 'tel:+393517055908' },
    { etichetta: 'Email', valore: 'ciccottandrea@gmail.com', href: 'mailto:ciccottandrea@gmail.com' },
    { etichetta: 'LinkedIn', valore: 'linkedin.com/in/ciccottandrea', href: 'https://www.linkedin.com/in/ciccottandrea' },
    { etichetta: 'GitHub', valore: 'github.com/cicco94', href: 'https://github.com/cicco94' },
  ],
  banner: { titolo: 'JAVA • DATA • CLOUD', sottotitolo: 'Backend engineering • distributed systems • modern web' },

  profilo: [
    'Software Engineer with international experience in software development and a strong specialization in the Java ecosystem. ' +
      'Passionate about technology and building scalable solutions, with experience in international teams and complex technical environments.',
    'Focused on continuous improvement, code quality, and learning new technologies. Background in backend development, ' +
      'data processing and management, distributed systems, and enterprise applications.',
  ],
  citazione: 'Do the best you can until you know better. Then when you know better, do better.',

  esperienze: [
    {
      organizzazione: 'BVGroup',
      settore: 'Enterprise technology & payment systems',
      ruolo: 'Java Developer',
      periodo: '2020 – 2026',
      luogo: { testo: 'Gibraltar', paesi: ['GI', 'ES'] },
      punti: [
        'Developed and maintained enterprise software applications.',
        'Backend development with a strong focus on the Java ecosystem.',
        'Collaborated within international software development teams.',
        'Worked with architectures and technologies designed for scalability and reliability.',
        'Worked with distributed systems and technologies for data processing and management.',
        'Contributed to continuous improvement of software applications and components.',
        'Worked in the context of generic enterprise payment systems and related software services.',
      ],
      tecnologie: [
        'Java', 'Java Spring', 'Kafka', 'MongoDB', 'NoSQL', 'SQL', 'Oracle SQL', 'Relational Databases',
        'Google Cloud Platform (GCP)', 'Docker', 'CI/CD', 'Maven', 'Git', 'JUnit', 'Testing',
        'Software Observability', 'JSON', 'JavaScript', 'CSS',
      ],
    },
    {
      organizzazione: 'Alveo Technology',
      settore: 'Cloud-based financial data management',
      ruolo: 'React.js Developer',
      periodo: '2019 – 2020',
      luogo: { testo: 'London, United Kingdom', paesi: ['GB'] },
      descrizione:
        'Developed and maintained web applications using React.js within a cloud-based financial data management platform. ' +
        'Focused on responsive, user-friendly interfaces, new features, and integration of frontend components with APIs and backend services. ' +
        'Worked closely with the development team to deliver scalable and maintainable solutions for complex financial data management requirements.',
      tecnologie: ['React.js', 'JavaScript', 'CSS', 'JSON', 'Scala', 'Maven', 'Git', 'Docker', 'Testing'],
    },
    {
      organizzazione: 'Xacria',
      settore: 'Telecommunications software',
      ruolo: 'Angular Developer',
      periodo: '2018 – 2019',
      luogo: { testo: 'Catania, Italy', paesi: ['IT'] },
      descrizione:
        'Developed and maintained web applications using Angular. Built responsive and user-friendly interfaces, integrated frontend applications ' +
        'with APIs, and implemented new features and improvements within a modern software environment for the telecommunications industry. ' +
        'Collaborated with the development team to deliver reliable and maintainable solutions tailored to complex business requirements.',
      tecnologie: ['Angular', 'JavaScript', 'CSS', 'JSON', 'Java Spring', 'Kafka', 'MongoDB', 'NoSQL', 'Maven', 'Git', 'Docker', 'Testing'],
    },
  ],

  formazione: [
    { ente: 'University of Catania', periodo: '2016 – 2018', titolo: 'MSc in Data Science', voto: '110/110' },
    { ente: 'University of Catania', periodo: '2012 – 2016', titolo: 'BSc in Computer Science' },
  ],

  competenze: [
    { area: 'Programming Languages', voci: ['Java', 'Scala', 'Python', 'JavaScript'] },
    { area: 'Backend & Frameworks', voci: ['Spring / Spring Boot', 'Spring WebFlux', 'Java ecosystem'] },
    { area: 'Data & Databases', voci: ['MongoDB', 'Data Modeling', 'MongoDB Aggregation Framework'] },
    { area: 'Distributed Systems & Streaming', voci: ['Apache Kafka', 'Kafka Streams'] },
    {
      area: 'Software Engineering',
      voci: [
        'Object-Oriented Programming', 'API Development', 'Reactive Programming', 'Distributed Systems',
        'Software Architecture', 'Clean Code', 'Design Patterns',
      ],
    },
    { area: 'Tools & Technologies', voci: ['Git', 'GitHub', 'Linux'] },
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

  progetti: [
    {
      organizzazione: 'GitHub',
      settore: 'Personal software projects & code',
      ruolo: 'GitHub Portfolio',
      link: { testo: 'github.com/cicco94', href: 'https://github.com/cicco94' },
      descrizione: 'Personal repository portfolio covering software development projects and technical experimentation.',
    },
  ],

  lingue: [
    { lingua: 'Italian', livello: 'Native', paese: 'IT' },
    { lingua: 'English', livello: 'Full professional proficiency', paese: 'GB' },
  ],

  riconoscimenti: [
    {
      organizzazione: 'Sidero Ltd',
      settore: 'Software engineering • IT',
      ruolo: 'Java Developer – Permanent Offer',
      periodo: '2019',
      luogo: { testo: 'Athlone, Ireland', paesi: ['IE'] },
      descrizione: 'Received a permanent Java Developer job offer, which I ultimately had to decline.',
    },
    {
      organizzazione: 'Gulliver Project',
      settore: 'International study experience',
      ruolo: 'Gulliver Project – Scholarship',
      periodo: '2011',
      luogo: { testo: 'Dublin, Ireland', paesi: ['IE'] },
      descrizione:
        'Scholarship that enabled a one-month stay in Dublin to study English, culminating in the Trinity B1 certification.',
    },
  ],

  hobby: [
    { categoria: 'Sport', voci: ['Blue-belt Brazilian Jiu-Jitsu — AJP Master 1 competitor', 'Brown-belt Traditional Jiu-Jitsu'] },
    { categoria: 'Gaming', voci: ['Magic: The Gathering Arena — Platinum 3 on Standard Bo3', 'Platinum trophies on games such as Skyrim'] },
  ],

  puntiDiForza: [
    'Strong commitment to continuous learning',
    'Continuous-improvement mindset',
    'Experience in international environments',
    'Interest in complex systems and emerging technologies',
    'Passion for technology',
    'Problem-solving attitude',
    'Strong team collaboration',
  ],
};
