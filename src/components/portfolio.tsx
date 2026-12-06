"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Layers3,
  Database,
  Workflow,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Download,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";


type Language = "pt" | "en";

const copy = {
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
    ],
  },
} as const;

const certificates = [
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

const skills = [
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

const projectMedia: Record<string, string[]> = {
  "JR Lingeries": [
    "jr-lingeries.png",
    "jr-lingeries-gif.gif",
    "jr-lingeries-gif-2.gif",
  ],
  "Nails by Samara": [],
  "Barber of Friends": [
    "barberoffriends.png",
    "home-barber.gif",
    "agenda-sem-cadastro.gif",
    "criar-conta-barber.gif",
    "cliente-agenda.gif",
    "adm-barber.gif",
  ],
  "FATEC Caronas": [
    "fatec-caronas.png",
  ],
  "The Dev News": ["the-dev-news.png", "the-dev-news.gif"],
};

function ProjectCarousel({
  project,
  index,
  featuredLabel,
}: {
  project: { name: string; mark: string; category: string; featured?: boolean };
  index: number;
  featuredLabel: string;
}) {
  const images = projectMedia[project.name] ?? [];
  const [active, setActive] = useState(0);
  const assetBase =
    "https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/src/assets/";
  const change = (direction: number) =>
    setActive(
      (current) => (current + direction + images.length) % images.length,
    );

  return (
    <div className="project-carousel">
      {images.length > 0 ? (
        <img
          className="project-carousel-image"
          src={assetBase + encodeURIComponent(images[active])}
          alt={`Prévia ${active + 1} de ${project.name}`}
          loading="lazy"
        />
      ) : (
        <div className="project-visual project-visual-fallback">
          <div className="project-visual-grid" />
          <span className="project-mark">{project.mark}</span>
        </div>
      )}
      <span className="project-category">{project.category}</span>
      {project.featured && (
        <span className="featured-label">{featuredLabel}</span>
      )}
      
      {images.length > 1 && (
        <>
          <button
            type="button"
            className="project-carousel-arrow prev"
            onClick={() => change(-1)}
            aria-label={`Imagem anterior de ${project.name}`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="project-carousel-arrow next"
            onClick={() => change(1)}
            aria-label={`Próxima imagem de ${project.name}`}
          >
            <ChevronRight size={18} />
          </button>
          <div
            className="project-carousel-dots"
            aria-label="Navegação das imagens"
          >
            {images.map((image, dotIndex) => (
              <button
                key={image}
                type="button"
                className={dotIndex === active ? "active" : ""}
                onClick={() => setActive(dotIndex)}
                aria-label={`Mostrar imagem ${dotIndex + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function PolaroidTiltCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  return (
    <div
      className="polaroid-scene"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        setTilt({ x: (0.5 - y) * 13, y: (x - 0.5) * 16, active: true });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0, active: false })}
    >
      <div
        className="polaroid-card"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) rotateZ(-3deg) scale(${tilt.active ? 1.035 : 1})`,
        }}
      >
        <div className="polaroid-photo">
          <img
            src="https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/src/assets/donovanIcon.png"
            alt="Donovan Bueno"
            loading="eager"
          />
        </div>
        <div className="polaroid-caption">
          <strong>Donovan Bueno</strong>
          <small>BUILD · LEARN · EVOLVE</small>
        </div>
        <span className="polaroid-shine" aria-hidden="true" />
      </div>
      <span className="polaroid-note">
        A LITTLE BIT OF ME <i>✳</i>
      </span>
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduce ? 0 : 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<"success" | "error" | "">("");
  const t = copy[language];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setResult("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(event.currentTarget),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error("Submission failed");
      setResult("success");
      form.reset();
    } catch {
      setResult("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Donovan Bueno — início">
          
          <span>
            DONOVAN BUENO DE DEUS
          </span>
        </a>
        <nav
          className={menuOpen ? "main-nav open" : "main-nav"}
          aria-label="Navegação principal"
        >
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={
                ["#inicio", "#sobre", "#experiencia", "#projetos", "#contato"][
                  index
                ]
              }
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="language-toggle"
            onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
            aria-label="Change language"
          >
            {language === "pt" ? "EN" : "PT"} <span>↗</span>
          </button>
          <a
            className="header-contact"
            href="https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/src/assets/curriculo.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <Download size={14} />
            {t.resume}
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">
            {t.role} <span> / 2026</span>
          </p>
          <h1>{t.title}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-links">
            <a className="button button-primary" href="#projetos">
              {t.projectsCta}
              <ArrowDownRight size={17} />
            </a>
            <a className="text-link" href="#contato">
              {t.contactCta}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/DevDonov4n"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/donovan-bueno-de-deus-2b77b8266/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
            <a href="mailto:donovanbueno456@gmail.com">
              <Mail size={17} /> E-mail
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-a" />
          <div className="art-orbit orbit-b" />
          <PolaroidTiltCard />
          
        </div>
        <a className="scroll-cue" href="#sobre">
          <span>{t.scroll}</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section className="about section-shell section-pad" id="sobre">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow">{t.aboutLabel}</p>
          </div>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <h2>{t.aboutTitle}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="about-copy">
              <p>{t.aboutText}</p>
              <p>{t.aboutText2}</p>
              <div className="focus-card">
                <span className="focus-icon">
                  <Code2 size={20} />
                </span>
                <div>
                  <strong>{t.focus}</strong>
                  <p>{t.focusText}</p>
                </div>
              </div>
              <div className="location">
                <MapPin size={15} />
                {t.location}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="experience section-shell section-pad"
        id="experiencia"
      >
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.experienceLabel}</p>
              <h2 className="section-title">{t.experienceTitle}</h2>
            </div>
            <BriefcaseBusiness className="heading-icon" />
          </div>
        </Reveal>
        <div className="timeline">
          {t.timeline.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.08}>
              <article className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-content">
                  <h3>{item.company}</h3>
                  <h4>{item.role}</h4>
                  <p>{item.description}</p>
                </div>
                
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="education section-shell section-pad">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.educationLabel}</p>
              <h2 className="section-title">{t.educationTitle}</h2>
            </div>
            <GraduationCap className="heading-icon" />
          </div>
        </Reveal>
        <div className="education-grid">
          {t.education.map((item, index) => (
            <Reveal key={item.place} delay={index * 0.08}>
              <article className="education-card">
                
                <span className="education-period">{item.period}</span>
                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="skills section-shell section-pad">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.skillsLabel}</p>
              <h2 className="section-title">{t.skillsTitle}</h2>
            </div>
            <Layers3 className="heading-icon" />
          </div>
        </Reveal>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <Reveal key={group.group} delay={index * 0.08}>
              <article className="skill-group">
                <span className="skill-icon">
                  {index === 0 ? (
                    <Code2 />
                  ) : index === 1 ? (
                    <Database />
                  ) : (
                    <Workflow />
                  )}
                </span>
                <h3>{group.group}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="projects section-shell section-pad" id="projetos">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.projectsLabel}</p>
              <h2 className="section-title">{t.projectsTitle}</h2>
              <p className="section-description">{t.projectsText}</p>
            </div>
            
          </div>
        </Reveal>
        <div className="projects-grid">
          {t.projects.map((project, index) => (
            <Reveal
              key={project.name}
              delay={(index % 2) * 0.08}
              className={
                project.featured ? "project-card featured" : "project-card"
              }
            >
              <article>
                <ProjectCarousel
                  project={project}
                  index={index}
                  featuredLabel={t.featured}
                />
                <div className="project-body">
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    <ArrowUpRight size={18} />
                  </div>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      <Github size={15} />
                      {t.source}
                    </a>
                    {"live" in project && project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        {t.live}
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="certificates section-shell section-pad">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {language === "pt"
                  ? "FORMAÇÃO COMPLEMENTAR"
                  : "ADDITIONAL TRAINING"}
              </p>
              <h2 className="section-title">
                {language === "pt" ? "Certificados" : "Certificates"}
              </h2>
            </div>
            
          </div>
        </Reveal>
        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.file} delay={(index % 3) * 0.05}>
              <a
                className="certificate-item"
                href={`https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/public/Certificados/${certificate.file}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="certificate-icon">
                  <GraduationCap size={19} />
                </span>
                <span>
                  <strong>{certificate.title}</strong>
                  <small>
                    {certificate.institution} · {certificate.date}
                  </small>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact section-shell section-pad" id="contato">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-copy">
              <p className="eyebrow">{t.contactLabel}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
              <div className="contact-direct">
                <a href="mailto:donovanbueno456@gmail.com">
                  <Mail size={17} />
                  donovanbueno456@gmail.com
                </a>
                <a
                  href="https://wa.me/5511914740589"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                {t.name}
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                {t.email}
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                {t.message}
                <textarea name="message" rows={4} required />
              </label>
              <button
                className="button button-primary"
                type="submit"
                disabled={sending}
              >
                {sending ? t.sending : t.send}
                <Send size={16} />
              </button>
              {result === "success" && (
                <p className="form-result success">
                  <CheckCircle2 size={16} />
                  {t.success}
                </p>
              )}
              {result === "error" && (
                <p className="form-result error">
                  <AlertCircle size={16} />
                  {t.error}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand" href="#inicio">
          <span className="brand-mark">
            d<span>.</span>
          </span>
          <span>
            DONOVAN BUENO<small>SOFTWARE DEVELOPER</small>
          </span>
        </a>
        <p>
          © {new Date().getFullYear()} Donovan Bueno. {t.footer}
        </p>
        <div>
          <a
            href="https://github.com/DevDonov4n"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/donovan-bueno-de-deus-2b77b8266/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a href="mailto:donovanbueno456@gmail.com" aria-label="E-mail">
            <Mail />
          </a>
        </div>
      </footer>
    </main>
  );
}
