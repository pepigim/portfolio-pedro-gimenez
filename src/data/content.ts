export type Lang = "es" | "en";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
  compact?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  name: string;
  description: string;
  bullets: string[];
  stack: string[];
  note: string;
  links: ProjectLink[];
}

export interface ProjectItem {
  name: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    name: string;
    title: string;
    location: string;
    bio: string[];
    ctaContact: string;
    ctaDownloadCv: string;
  };
  skills: {
    heading: string;
    groups: { title: string; items: string[] }[];
  };
  experience: {
    heading: string;
    additionalHeading: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    featuredLabel: string;
    otherLabel: string;
    featured: FeaturedProject;
    items: ProjectItem[];
  };
  education: {
    heading: string;
    degree: string;
    school: string;
    location: string;
    period: string;
    certificationsHeading: string;
    certifications: { title: string; issuer: string; year: string }[];
    languagesHeading: string;
    languages: { name: string; level: string }[];
  };
  contact: {
    heading: string;
    subheading: string;
    emailLabel: string;
    phoneLabel: string;
    copiedLabel: string;
  };
  footer: string;
}

const email = "ing.pedrogime@gmail.com";
const phone = "+595 975 644909";
const phoneHref = "https://wa.me/595975644909";
const linkedin = "https://www.linkedin.com/in/pedro-gim%C3%A9nez";
const github = "https://github.com/pepigim";

export const socials = { email, phone, phoneHref, linkedin, github };

export const contentByLang: Record<Lang, Content> = {
  es: {
    meta: {
      title: "Pedro Gimenez — Front End Developer",
      description:
        "Portfolio de Pedro Gimenez, Front End Developer en Asunción, Paraguay. React, TypeScript, Node.js.",
    },
    nav: {
      about: "Sobre mí",
      skills: "Habilidades",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      name: "Pedro Gimenez",
      title: "Front End Developer",
      location: "Asunción, Paraguay (GMT-3)",
      bio: [
        "Desarrollador Front End con más de 5 años de experiencia, orientado a la calidad del diseño, las buenas prácticas y la performance. Disfruto construir productos prolijos, accesibles y con foco en la experiencia del usuario.",
        "He desarrollado soluciones tecnológicas tanto para organizaciones públicas como privadas, usando JavaScript, React, Angular, React Native y TypeScript, con experiencia también en desarrollo full-stack (Node.js, Express, PostgreSQL) — desde banca y telecomunicaciones hasta instituciones de gobierno.",
        "Apasionado por el aprendizaje continuo y los nuevos desafíos. Mi objetivo es seguir creciendo profesionalmente mediante la innovación, la excelencia técnica y la colaboración con equipos distribuidos.",
      ],
      ctaContact: "Hablemos",
      ctaDownloadCv: "Descargar CV",
    },
    skills: {
      heading: "Habilidades",
      groups: [
        { title: "Lenguajes · Avanzado", items: ["JavaScript", "TypeScript", "PHP"] },
        { title: "Lenguajes · Intermedio", items: ["Java", "C#"] },
        { title: "Lenguajes · Básico", items: ["Python", "Ruby", "C"] },
        {
          title: "Frameworks & Librerías",
          items: ["React", "React Native", "Angular", "Node.js", "Strapi", "Material-UI", "Tailwind CSS"],
        },
        {
          title: "Herramientas & DevOps",
          items: ["Git", "GitHub", "GitLab", "Bitbucket", "Jenkins", "Docker", "Azure", "AWS", "Jira"],
        },
        { title: "Bases de Datos", items: ["MySQL", "PostgreSQL", "SQL Server", "Oracle", "Firebird"] },
        { title: "Metodologías", items: ["Scrum", "XP"] },
      ],
    },
    experience: {
      heading: "Experiencia",
      additionalHeading: "Experiencia adicional",
      items: [
        {
          company: "Excelsis",
          role: "Front End Developer",
          period: "Octubre 2025 — Presente",
          location: "Asunción, Paraguay",
          bullets: [
            "Participé en dos proyectos simultáneos como desarrollador Front End para instituciones públicas.",
            "Corte Suprema de Justicia (CSJ) — Sistema de RRHH: implementé el módulo de circunscripciones para la postulación de candidatos, cubriendo la vista del postulante y los accesos internos de verificadores y supervisores, logrando un 80% de mejora en el módulo.",
            "Ministerio de Economía y Finanzas (MEF) — SIGEBYS: mejoré la experiencia del módulo de Depreciación de Bienes en un 75%, habilitando la generación de reportes.",
          ],
          stack: ["React", "Angular", "JavaScript", "TypeScript", "MUI", "HTML", "CSS", "Docker", "APISix", "GitLab", "Redmine", "Git", "Jira", "Bitbucket"],
        },
        {
          company: "Edge Mobile Ideas (para Millicom / Tigo Regional)",
          role: "Full Stack Developer",
          period: "Febrero 2025 — Agosto 2025",
          location: "Remoto desde Asunción, Paraguay",
          bullets: [
            "Desarrollo remoto para Millicom (Tigo Regional) en el sistema Home Activator, usado por clientes y vendedores en Paraguay, Colombia, Honduras, Guatemala, El Salvador, Nicaragua y Bolivia.",
            "Mejoré la experiencia y el rendimiento de la plataforma en sus versiones asistida y no asistida, facilitando la autogestión de servicios.",
            "Logré un 60% de mejora en la eficiencia operativa, optimizando tiempos y recursos para miles de usuarios en toda la región.",
          ],
          stack: ["React", "Node.js", "TypeScript", "AWS", "Jenkins", "GitLab", "Strapi", "HTML", "CSS"],
        },
        {
          company: "Banco Continental SAECA",
          role: "Front End / Full Stack Developer",
          period: "Setiembre 2021 — Febrero 2025",
          location: "Asunción, Paraguay",
          bullets: [
            "Mejoré la experiencia de usuario y la performance del home banking, logrando una optimización del 80% en tiempos de solicitud.",
            "Rediseñé la página pública del banco e incorporé nuevos módulos que aumentaron la autogestión en un 70%.",
          ],
          stack: ["React", "React Native", "Angular", "TypeScript", "Strapi", "Material-UI", "HTML", "CSS"],
        },
        {
          company: "Cabaña los Troncos S.A.",
          role: "Front End Developer",
          period: "Setiembre 2021 — Febrero 2025",
          location: "Asunción, Paraguay",
          bullets: [
            "Implementé mejoras en el proceso de desbloqueo de tarjetas y gestión de pagos favoritos en la nueva web del banco, logrando un aumento del 30% en la eficiencia de los pagos online.",
          ],
          stack: ["React", "TypeScript", "Material-UI", "HTML", "CSS"],
          compact: true,
        },
        {
          company: "Datapar S.A.",
          role: "Analista de Software Pleno",
          period: "Mayo 2021 — Agosto 2021",
          location: "Paraguay",
          bullets: [
            'Optimicé el módulo de producción del sistema "Producción Web", mejorando en un 25% el rendimiento del flujo de materia prima desde el front-end.',
          ],
          stack: ["Angular", "TypeScript", "Java", "HTML", "CSS"],
          compact: true,
        },
      ],
    },
    projects: {
      heading: "Proyectos",
      featuredLabel: "Proyecto destacado",
      otherLabel: "Otros proyectos",
      featured: {
        name: "Agendia — Gestión para clínicas odontológicas",
        description:
          "Sistema integral de gestión para clínicas odontológicas: agenda visual semanal con reserva en un click, historia clínica digital, odontograma interactivo y panel de \"Mis Pacientes\" para el profesional.",
        bullets: [
          "Calendario semanal interactivo para agendar turnos con un solo click, con cancelación y liberación automática del horario.",
          "Historia clínica digital y odontograma interactivo por paciente.",
          "Backend con autenticación JWT, roles de usuario y recordatorios automáticos por email vía tareas programadas (node-cron).",
        ],
        stack: ["React", "TypeScript", "Vite", "React Router", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT"],
        note: "Proyecto propio full-stack — código privado por el momento.",
        links: [],
      },
      items: [
        {
          name: "Gestor de Gastos",
          description:
            "Sistema de control de gastos mensuales en React.js que ayudó a los usuarios a reducir un 30% sus gastos promedio.",
          stack: ["React", "JavaScript"],
          links: [{ label: "Código", href: "https://github.com/pepigim/Gestor_de_gastos" }],
        },
        {
          name: "App de Pronóstico del Clima",
          description:
            "App de pronóstico del clima con React + TypeScript, mejorando en un 30% la velocidad de búsqueda de ciudades y la predicción semanal.",
          stack: ["React", "TypeScript"],
          links: [],
        },
        {
          name: "Sistema para Veterinarias",
          description:
            "Sistema de gestión para veterinarias en React.js + Tailwind CSS que mejoró en un 40% el registro y seguimiento de pacientes.",
          stack: ["React", "Tailwind CSS", "Material UI"],
          links: [{ label: "Código", href: "https://github.com/pepigim/Veterinaria" }],
        },
        {
          name: "App de Navegación Móvil",
          description:
            "App en React Native para practicar patrones de navegación (stack, tabs y drawer) con una interfaz de pedidos de comida rápida.",
          stack: ["React Native", "TypeScript", "React Navigation"],
          links: [{ label: "Código", href: "https://github.com/pepigim/NavigationApp" }],
        },
      ],
    },
    education: {
      heading: "Educación",
      degree: "Ingeniería Informática",
      school: "Universidad Nacional de Itapúa, Facultad de Ingeniería",
      location: "Encarnación, Paraguay",
      period: "Noviembre 2013",
      certificationsHeading: "Certificaciones",
      certifications: [{ title: "Inglés Intermedio", issuer: "Centro Cultural Paraguayo Americano (CCPA)", year: "2013" }],
      languagesHeading: "Idiomas",
      languages: [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "B2 Upper Intermediate (en formación continua)" },
      ],
    },
    contact: {
      heading: "Contacto",
      subheading: "¿Tenés una oportunidad o un proyecto en mente? Escribime.",
      emailLabel: "Email",
      phoneLabel: "WhatsApp",
      copiedLabel: "Copiado",
    },
    footer: "Diseñado y desarrollado por Pedro Gimenez.",
  },
  en: {
    meta: {
      title: "Pedro Gimenez — Front End Developer",
      description:
        "Portfolio of Pedro Gimenez, Front End Developer based in Asunción, Paraguay. React, TypeScript, Node.js.",
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      name: "Pedro Gimenez",
      title: "Front End Developer",
      location: "Asunción, Paraguay (GMT-3)",
      bio: [
        "Front End Developer with 5+ years of experience, focused on design quality, best practices, and performance. I enjoy building clean, accessible products with a strong focus on user experience.",
        "I've built technology solutions for both public and private organizations using JavaScript, React, Angular, React Native, and TypeScript, with additional full-stack experience (Node.js, Express, PostgreSQL) — across banking, telecom, and government institutions.",
        "Passionate about continuous learning and new challenges. My goal is to keep growing professionally through innovation, technical excellence, and collaboration with distributed teams.",
      ],
      ctaContact: "Let's talk",
      ctaDownloadCv: "Download CV",
    },
    skills: {
      heading: "Skills",
      groups: [
        { title: "Languages · Advanced", items: ["JavaScript", "TypeScript", "PHP"] },
        { title: "Languages · Intermediate", items: ["Java", "C#"] },
        { title: "Languages · Basic", items: ["Python", "Ruby", "C"] },
        {
          title: "Frameworks & Libraries",
          items: ["React", "React Native", "Angular", "Node.js", "Strapi", "Material-UI", "Tailwind CSS"],
        },
        {
          title: "Tools & DevOps",
          items: ["Git", "GitHub", "GitLab", "Bitbucket", "Jenkins", "Docker", "Azure", "AWS", "Jira"],
        },
        { title: "Databases", items: ["MySQL", "PostgreSQL", "SQL Server", "Oracle", "Firebird"] },
        { title: "Methodologies", items: ["Scrum", "XP"] },
      ],
    },
    experience: {
      heading: "Experience",
      additionalHeading: "Additional experience",
      items: [
        {
          company: "Excelsis",
          role: "Front End Developer",
          period: "October 2025 — Present",
          location: "Asunción, Paraguay",
          bullets: [
            "Worked on two simultaneous Front End projects for public institutions.",
            "Supreme Court of Justice (CSJ) — HR System: implemented the circunscripciones module for candidate applications, covering both the applicant view and internal access for verifiers and supervisors, achieving an 80% improvement in the module.",
            "Ministry of Economy and Finance (MEF) — SIGEBYS: improved the Asset Depreciation module experience by 75%, enabling report generation.",
          ],
          stack: ["React", "Angular", "JavaScript", "TypeScript", "MUI", "HTML", "CSS", "Docker", "APISix", "GitLab", "Redmine", "Git", "Jira", "Bitbucket"],
        },
        {
          company: "Edge Mobile Ideas (for Millicom / Tigo Regional)",
          role: "Full Stack Developer",
          period: "February 2025 — August 2025",
          location: "Remote from Asunción, Paraguay",
          bullets: [
            "Remote development for Millicom (Tigo Regional) on the Home Activator system, used by customers and sales agents across Paraguay, Colombia, Honduras, Guatemala, El Salvador, Nicaragua, and Bolivia.",
            "Improved the platform's UX and performance across both assisted and self-service versions, enabling customer self-management of services.",
            "Achieved a 60% improvement in operational efficiency, optimizing time and resources for thousands of users region-wide.",
          ],
          stack: ["React", "Node.js", "TypeScript", "AWS", "Jenkins", "GitLab", "Strapi", "HTML", "CSS"],
        },
        {
          company: "Banco Continental SAECA",
          role: "Front End / Full Stack Developer",
          period: "September 2021 — February 2025",
          location: "Asunción, Paraguay",
          bullets: [
            "Improved the UX and performance of the home banking platform, achieving an 80% optimization in request times.",
            "Redesigned the bank's public website and added new modules that increased self-service usage by 70%.",
          ],
          stack: ["React", "React Native", "Angular", "TypeScript", "Strapi", "Material-UI", "HTML", "CSS"],
        },
        {
          company: "Cabaña los Troncos S.A.",
          role: "Front End Developer",
          period: "September 2021 — February 2025",
          location: "Asunción, Paraguay",
          bullets: [
            "Implemented improvements to the card-unlock flow and favorite-payments management on the bank's new website, increasing online payment efficiency by 30%.",
          ],
          stack: ["React", "TypeScript", "Material-UI", "HTML", "CSS"],
          compact: true,
        },
        {
          company: "Datapar S.A.",
          role: "Mid-level Software Analyst",
          period: "May 2021 — August 2021",
          location: "Paraguay",
          bullets: [
            "Optimized the production module of the \"Producción Web\" system, improving raw-material flow performance by 25% from the front end.",
          ],
          stack: ["Angular", "TypeScript", "Java", "HTML", "CSS"],
          compact: true,
        },
      ],
    },
    projects: {
      heading: "Projects",
      featuredLabel: "Featured project",
      otherLabel: "Other projects",
      featured: {
        name: "Agendia — Dental Clinic Management",
        description:
          "End-to-end management system for dental clinics: a click-to-book weekly visual schedule, digital clinical records, an interactive odontogram, and a \"My Patients\" dashboard for the practitioner.",
        bullets: [
          "Interactive weekly calendar for one-click appointment booking, with cancellation and automatic slot release.",
          "Digital clinical history and interactive odontogram per patient.",
          "Backend with JWT authentication, user roles, and automated email reminders via scheduled jobs (node-cron).",
        ],
        stack: ["React", "TypeScript", "Vite", "React Router", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT"],
        note: "Personal full-stack project — private repository for now.",
        links: [],
      },
      items: [
        {
          name: "Expense Tracker",
          description:
            "Monthly expense-tracking app built in React.js that helped users reduce their average spending by 30%.",
          stack: ["React", "JavaScript"],
          links: [{ label: "Code", href: "https://github.com/pepigim/Gestor_de_gastos" }],
        },
        {
          name: "Weather Forecast App",
          description:
            "Weather forecast app built with React + TypeScript, improving city search speed and weekly forecast rendering by 30%.",
          stack: ["React", "TypeScript"],
          links: [],
        },
        {
          name: "Veterinary Clinic System",
          description:
            "Management system for veterinary clinics built with React.js + Tailwind CSS that improved patient registration and tracking by 40%.",
          stack: ["React", "Tailwind CSS", "Material UI"],
          links: [{ label: "Code", href: "https://github.com/pepigim/Veterinaria" }],
        },
        {
          name: "Mobile Navigation App",
          description:
            "React Native app to practice navigation patterns (stack, tabs, and drawer) with a fast-food ordering interface.",
          stack: ["React Native", "TypeScript", "React Navigation"],
          links: [{ label: "Code", href: "https://github.com/pepigim/NavigationApp" }],
        },
      ],
    },
    education: {
      heading: "Education",
      degree: "Computer Engineering",
      school: "Universidad Nacional de Itapúa, School of Engineering",
      location: "Encarnación, Paraguay",
      period: "November 2013",
      certificationsHeading: "Certifications",
      certifications: [{ title: "Intermediate English", issuer: "Centro Cultural Paraguayo Americano (CCPA)", year: "2013" }],
      languagesHeading: "Languages",
      languages: [
        { name: "Spanish", level: "Native" },
        { name: "English", level: "B2 Upper Intermediate (currently in training)" },
      ],
    },
    contact: {
      heading: "Contact",
      subheading: "Have an opportunity or a project in mind? Get in touch.",
      emailLabel: "Email",
      phoneLabel: "WhatsApp",
      copiedLabel: "Copied",
    },
    footer: "Designed and developed by Pedro Gimenez.",
  },
};
