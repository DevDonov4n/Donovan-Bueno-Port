import type { ReactNode } from "react";

export type Language = "pt" | "en";

export const copy = {
  pt: {
    nav: ["Início", "Sobre", "Experiência", "Projetos", "Contato"],
    role: "ENGENHEIRO DE SOFTWARE",
    title: (
      <>
        Construindo soluções
        <br />
        <em>que fazem sentido.</em>
      </>
    ),
    intro:
      "Sou Donovan Bueno, engenheiro de software em formação. Gosto de transformar problemas reais em produtos digitais bem pensados do front-end à lógica por trás da aplicação.",
    projectsCta: "Explorar projetos",
    contactCta: "Vamos conversar",
    scroll: "ROLE PARA EXPLORAR",
    aboutLabel: "UM POUCO SOBRE MIM",
    aboutTitle: "Tecnologia com propósito, curiosidade sem limite.",
    aboutText:
      "Minha jornada é guiada pela vontade de entender como as coisas funcionam e como a tecnologia pode melhorar o dia a dia. Estudo, experimento e construo projetos que conectam interface, regras de negócio e dados.",
    aboutText2:
      "Atualmente curso Desenvolvimento de Software Multiplataforma na FATEC Atibaia e sigo aprofundando meus conhecimentos em desenvolvimento web, arquitetura de aplicações e banco de dados.",
    focus: "O que me move",
    focusText:
      "Aprender na prática, resolver problemas e construir experiências digitais úteis, acessíveis e consistentes.",
    experienceLabel: "TRAJETÓRIA",
    experienceTitle: "Experiência profissional",
    educationLabel: "APRENDIZADO CONTÍNUO",
    educationTitle: "Formação",
    skillsLabel: "FERRAMENTAS DO DIA A DIA",
    skillsTitle: "Tecnologias & ferramentas",
    projectsLabel: "SELEÇÃO DE TRABALHOS",
    projectsTitle: "Projetos que tiraram ideias do papel.",
    projectsText:
      "Uma seleção de projetos pessoais e soluções desenvolvidas para necessidades reais.",
    featured: "EM DESTAQUE",
    source: "Código-fonte",
    live: "Acessar projeto",
    inProgress: "Em desenvolvimento",
    contactLabel: "CONTATO",
    contactTitle: "Tem uma ideia? Vamos construir algo.",
    contactText:
      "Estou aberto a conversar sobre oportunidades, projetos e boas ideias. Me conte o que você tem em mente.",
    name: "Seu nome",
    email: "Seu e-mail",
    message: "Como posso ajudar?",
    send: "Enviar mensagem",
    sending: "Enviando...",
    success: "Mensagem enviada! Obrigado pelo contato.",
    error:
      "Não foi possível enviar. Tente novamente ou fale comigo pelo LinkedIn.",
    footer: "Feito com intenção, café e código.",
    resume: "Currículo PDF",
    location: "Atibaia, SP · Brasil",
    timeline: [
      {
        period: "Set/2026 — Atual",
        company: "Essity",
        role: "Jovem Aprendiz · Logística",
        description:
          "Atuação em rotinas operacionais e processos logísticos em ambiente multinacional, utilizando sistemas de gestão e apoiando a organização do fluxo de informações.",
      },
      {
        period: "Mar/2026 — Ago/2026",
        company: "VillaNet Telecom",
        role: "Back Office II",
        description:
          "Suporte técnico, análise de ocorrências e apoio a demandas administrativas e financeiras. Contato com dados, processos internos e iniciativas de automação.",
      },
      {
        period: "2025 — 2026",
        company: "Drogaria Paraná",
        role: "Auxiliar de Escritório",
        description:
          "Organização do setor, controle de estoque e conferência de notas fiscais.",
      },
    ],
    education: [
      {
        title: "Tecnologia em Desenvolvimento de Software Multiplataforma",
        place: "FATEC Atibaia",
        period: "Cursando",
        detail:
          "Desenvolvimento web e mobile, programação, banco de dados e engenharia de software.",
      },
      {
        title: "Técnico em Desenvolvimento de Sistemas",
        place: "ETEC Professor Carmine Biagio Tundisi",
        period: "2022 — 2024",
        detail:
          "Fundamentos de desenvolvimento front-end e back-end, banco de dados e sistemas.",
      },
      {
        title: "Engenharia de Software",
        place: "Escola DNC",
        period: "Formação complementar",
        detail:
          "Prática em desenvolvimento web, interfaces, aplicações e fundamentos de engenharia de software.",
      },
    ],
    projects: [
      {
        name: "JR Lingeries",
        category: "E-commerce & gestão",
        description:
          "Plataforma de e-commerce e gestão desenvolvida para um negócio real, com área administrativa, controle de produtos e fluxos operacionais.",
        stack: ["Next.js", "TypeScript", "Prisma", "Turso"],
        repo: "https://github.com/DevDonov4n/jr-lingeries",
        live: "https://jr-lingeries.vercel.app",
        mark: "JR",
        featured: true,
      },
      {
        name: "Nails by Samara",
        category: "Gestão & agendamentos",
        description:
          "Sistema para gestão de nail designer com agendamentos, painel administrativo, fidelidade, financeiro, eventos e portfólio de trabalhos.",
        stack: ["Next.js", "TypeScript", "Prisma", "Turso"],
        repo: "https://github.com/DevDonov4n/Nails",
        live: "https://nailsbysamara.vercel.app",
        mark: "NS",
        featured: true,
      },
      {
        name: "Barber of Friends",
        category: "Plataforma web",
        description:
          "Plataforma de barbearia com agendamento, painel do cliente, administração e recursos de fidelidade.",
        stack: ["Next.js", "TypeScript", "Prisma", "MySQL"],
        repo: "https://github.com/DevDonov4n/Barber-of-Friends",
        mark: "BF",
      },
      {
        name: "FATEC Caronas",
        category: "Projeto acadêmico",
        description:
          "Aplicação colaborativa para conectar pessoas da comunidade acadêmica em deslocamentos compartilhados.",
        stack: ["JavaScript", "HTML", "CSS", "Git"],
        repo: "https://github.com/Faculdade-de-tecnologia-Fatec/Fatec-Caronas",
        live: "https://faculdade-de-tecnologia-fatec.github.io/Fatec-Caronas/apresentacao.html",
        mark: "FC",
      },
      {
        name: "The Dev News",
        category: "Front-end",
        description:
          "Landing page para um portal de notícias sobre programação, com foco em hierarquia visual e responsividade.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio2",
        mark: "DN",
      },
      {
        name: "Board de Tarefas",
        category: "Aplicação web",
        description: "Board de tarefas desenvolvido com HTML, CSS e JavaScript, explorando Local Storage, gerenciamento de estado e componentização.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio3",
        mark: "BT",
      },
      {
        name: "Landing Page DNC",
        category: "Front-end",
        description: "Landing page institucional desenvolvida com HTML, CSS e JavaScript, com integração ao Sheet Monkey.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio01",
        mark: "LP",
      },
      {
        name: "Portfólio Pessoal",
        category: "Front-end",
        description: "Versão anterior do meu portfólio, criada para apresentar minha trajetória, habilidades e projetos em desenvolvimento de software.",
        stack: ["React", "JavaScript", "TypeScript", "HTML", "CSS"],
        repo: "https://github.com/DevDonov4n/Donovan-Bueno-Port",
        mark: "DB",
      },
    ],
  },
  en: {
    nav: ["Home", "About", "Experience", "Projects", "Contact"],
    role: "SOFTWARE ENGINEER",
    title: (
      <>
        Building solutions
        <br />
        <em>that make sense.</em>
      </>
    ),
    intro:
      "I'm Donovan Bueno, a software engineer in training. I enjoy turning real problems into thoughtful digital products — from the interface to the logic behind the application.",
    projectsCta: "Explore projects",
    contactCta: "Let's talk",
    scroll: "SCROLL TO EXPLORE",
    aboutLabel: "A LITTLE ABOUT ME",
    aboutTitle: "Purposeful technology, endless curiosity.",
    aboutText:
      "My journey is driven by the desire to understand how things work and how technology can improve everyday life. I study, experiment and build projects connecting interfaces, business rules and data.",
    aboutText2:
      "I'm currently studying Multiplatform Software Development at FATEC Atibaia while deepening my knowledge of web development, application architecture and databases.",
    focus: "What drives me",
    focusText:
      "Learning by doing, solving problems and building useful, accessible and consistent digital experiences.",
    experienceLabel: "JOURNEY",
    experienceTitle: "Professional experience",
    educationLabel: "LIFELONG LEARNING",
    educationTitle: "Education",
    skillsLabel: "TOOLS I WORK WITH",
    skillsTitle: "Technology & tools",
    projectsLabel: "SELECTED WORK",
    projectsTitle: "Projects that brought ideas to life.",
    projectsText:
      "A selection of personal projects and solutions built for real needs.",
    featured: "FEATURED",
    source: "Source code",
    live: "View project",
    inProgress: "In progress",
    contactLabel: "CONTACT",
    contactTitle: "Have an idea? Let's build something.",
    contactText:
      "I'm open to conversations about opportunities, projects and good ideas. Tell me what's on your mind.",
    name: "Your name",
    email: "Your email",
    message: "How can I help?",
    send: "Send message",
    sending: "Sending...",
    success: "Message sent! Thanks for reaching out.",
    error:
      "Couldn't send your message. Please try again or contact me on LinkedIn.",
    footer: "Made with intention, coffee and code.",
    resume: "Resume PDF",
    location: "Atibaia, SP · Brazil",
    timeline: [
      {
        period: "Sep/2026 — Present",
        company: "Essity",
        role: "Logistics Apprentice",
        description:
          "Supporting operational routines and logistics processes in a multinational environment, using management systems and helping organize information flows.",
      },
      {
        period: "Mar/2026 — Aug/2026",
        company: "VillaNet Telecom",
        role: "Back Office II",
        description:
          "Technical support, issue analysis and assistance with administrative and financial demands. Exposure to data, internal processes and automation initiatives.",
      },
      {
        period: "2025 — 2026",
        company: "Drogaria Paraná",
        role: "Office Assistant",
        description:
          "Department organization, inventory control and invoice checking.",
      },
    ],
    education: [
      {
        title: "Technology Degree in Multiplatform Software Development",
        place: "FATEC Atibaia",
        period: "In progress",
        detail:
          "Web and mobile development, programming, databases and software engineering.",
      },
      {
        title: "Technical Degree in Systems Development",
        place: "ETEC Professor Carmine Biagio Tundisi",
        period: "2022 — 2024",
        detail:
          "Front-end and back-end development fundamentals, databases and systems.",
      },
      {
        title: "Software Engineering",
        place: "Escola DNC",
        period: "Additional training",
        detail:
          "Hands-on web development, interfaces, applications and software engineering fundamentals.",
      },
    ],
    projects: [
      {
        name: "JR Lingeries",
        category: "E-commerce & management",
        description:
          "E-commerce and management platform built for a real business, with an admin area, product control and operational workflows.",
        stack: ["Next.js", "TypeScript", "Prisma", "Turso"],
        repo: "https://github.com/DevDonov4n/jr-lingeries",
        live: "https://jr-lingeries.vercel.app",
        mark: "JR",
        featured: true,
      },
      {
        name: "Nails by Samara",
        category: "Management & booking",
        description:
          "Business platform for a nail designer with scheduling, admin dashboard, loyalty, finances, events and work portfolio.",
        stack: ["Next.js", "TypeScript", "Prisma", "Turso"],
        repo: "https://github.com/DevDonov4n/Nails",
        live: "https://nailsbysamara.vercel.app",
        mark: "NS",
        featured: true,
      },
      {
        name: "Barber of Friends",
        category: "Web platform",
        description:
          "Barbershop platform with scheduling, customer dashboard, administration and loyalty features.",
        stack: ["Next.js", "TypeScript", "Prisma", "MySQL"],
        repo: "https://github.com/DevDonov4n/Barber-of-Friends",
        mark: "BF",
      },
      {
        name: "FATEC Caronas",
        category: "Academic project",
        description:
          "Collaborative application connecting members of the academic community for shared rides.",
        stack: ["JavaScript", "HTML", "CSS", "Git"],
        repo: "https://github.com/Faculdade-de-tecnologia-Fatec/Fatec-Caronas",
        live: "https://faculdade-de-tecnologia-fatec.github.io/Fatec-Caronas/apresentacao.html",
        mark: "FC",
      },
      {
        name: "The Dev News",
        category: "Front-end",
        description:
          "Landing page for a programming news portal, focused on visual hierarchy and responsiveness.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio2",
        mark: "DN",
      },
      {
        name: "Board de Tarefas",
        category: "Web application",
        description: "Task board built with HTML, CSS and JavaScript, exploring Local Storage, state management and componentization.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio3",
        mark: "BT",
      },
      {
        name: "Landing Page DNC",
        category: "Front-end",
        description: "Institutional landing page built with HTML, CSS and JavaScript, integrated with Sheet Monkey.",
        stack: ["HTML", "CSS", "JavaScript"],
        repo: "https://github.com/DevDonov4n/RID-219930_Desafio01",
        mark: "LP",
      },
      {
        name: "Personal Portfolio",
        category: "Front-end",
        description: "Previous version of my portfolio, created to showcase my journey, skills and software development projects.",
        stack: ["React", "JavaScript", "TypeScript", "HTML", "CSS"],
        repo: "https://github.com/DevDonov4n/Donovan-Bueno-Port",
        mark: "DB",
      },
    ],
  },
} as const;

export const certificates = [
  {
    title: "Desenvolvedor Front-End",
    institution: "Escola DNC",
    date: "27/10/2026",
    file: "front-end.pdf",
  },
  {
    title: "Nest e Next.js",
    institution: "Escola DNC",
    date: "26/11/2026",
    file: "NEST-NEXT.pdf",
  },
  {
    title: "Integração de API REST com Nest.js",
    institution: "Escola DNC",
    date: "25/11/2026",
    file: "API-REST-NEST.pdf",
  },
  {
    title: "Banco de dados: SQL e MongoDB",
    institution: "Escola DNC",
    date: "15/11/2026",
    file: "SQL-MONGO.pdf",
  },
  {
    title: "Fundamentos de Node.js",
    institution: "Escola DNC",
    date: "27/10/2026",
    file: "node-js.pdf",
  },
  {
    title: "React com TypeScript",
    institution: "Escola DNC",
    date: "15/09/2026",
    file: "reactTS.pdf",
  },
  {
    title: "React",
    institution: "Escola DNC",
    date: "04/04/2026",
    file: "react.pdf",
  },
  {
    title: "JavaScript Avançado",
    institution: "Escola DNC",
    date: "04/01/2026",
    file: "javascript-avancado.pdf",
  },
  {
    title: "HTML e CSS",
    institution: "Escola DNC",
    date: "03/08/2025",
    file: "htmlcss.pdf",
  },
  {
    title: "CAPACITA+: Construa com o Gemini",
    institution: "Google Cloud",
    date: "25/09/2026",
    file: "Certificado-Capacita.pdf",
  },
];

export const skills = [
  {
    group: "FRONT-END",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Motion",
    ],
  },
  {
    group: "BACK-END & DATA",
    items: ["Node.js", "REST APIs", "SQL", "Prisma", "MySQL", "Turso"],
  },
  {
    group: "WORKFLOW",
    items: [
      "Git & GitHub",
      "Figma",
      "Vercel",
      "Agile",
      "Responsive Design",
      "UI/UX",
    ],
  },
];
