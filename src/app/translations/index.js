import id from "./id";

const translations = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Work",
      about: "About",
      contact: "Start a project",
      toggleMenu: "Open or close the menu",
    },

    footer: {
      desc: "A software studio in Bogor building web platforms, point-of-sale and billing systems for growing businesses.",
      copyright: "© 2026 PT Agilix Tech. All rights reserved.",
      company: "Company",
      process: "How we work",
      connect: "Contact",
      legal: "Legal",
      privacy: "Privacy policy",
      terms: "Terms of service",
    },

    home: {
      heroTitle: "We build the software businesses run on every day.",
      heroDesc:
        "Agilix designs and engineers web platforms — from multi-outlet point of sale to subscription billing — and stays on to keep them running.",
      heroStart: "Start a project",
      heroWork: "See our work",
      heroStageLabel: "Screens from Agilix POS and Agilix Console, both in production",

      stackTitle: "What we build with",

      workTitle: "Running in production, not just in a pitch deck",
      workDesc:
        "Two products we designed, built and still operate. Cashiers open shifts on one; the other bills every tenant that uses it.",
      workMore: "All projects",
      workRead: "Read the case study",

      servicesTitle: "What we do",
      servicesDesc:
        "One team from first sketch to production server, so nothing gets lost between design, code and hosting.",
      servicesMore: "Service details",

      processTitle: "From brief to go-live in eight checkpoints",
      processDesc:
        "Every project follows the same path, with payments tied to work you have signed off — never to time passed.",

      ctaTitle: "Have a system you need built or fixed?",
      ctaDesc: "Tell us what it should do. We will come back with questions or a first estimate.",
      ctaBtn: "Start a project",
      ctaAlt: "Chat on WhatsApp",
    },

    // Shared list used on the home bento and the services page
    serviceList: [
      {
        key: "web",
        title: "Web platforms",
        desc: "Business apps, dashboards and multi-tenant SaaS built on Next.js and Node — fast to load and easy to extend.",
        items: ["Multi-tenant SaaS", "Admin dashboards", "Company websites", "API integrations"],
      },
      {
        key: "pos",
        title: "Point of sale & operations",
        desc: "Cashier, shift, inventory and PSAK-ready reporting for F&B and retail, across as many outlets as you run.",
        items: ["Multi-outlet POS", "Inventory & stock", "Financial reports"],
      },
      {
        key: "design",
        title: "Product & UI design",
        desc: "Interfaces your staff learn in an afternoon, backed by a design system so new screens stay consistent.",
        items: ["UX flows", "Design systems", "Prototypes"],
      },
      {
        key: "cloud",
        title: "Cloud & DevOps",
        desc: "Containerised deployments, CI pipelines, backups and monitoring on the provider you choose.",
        items: ["Docker", "CI/CD", "Backups"],
      },
      {
        key: "care",
        title: "Maintenance & support",
        desc: "Security patches, uptime monitoring and a direct line to the engineers who wrote the code.",
        items: ["Monitoring", "Patching", "SLA"],
      },
    ],

    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Laravel",
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "Redis",
      "Docker",
      "Tailwind CSS",
      "React Native",
      "AWS",
      "NextAuth.js",
    ],

    sectors: {
      title: "Built for",
      list: ["Cafés & restaurants", "Retail stores", "Multi-outlet chains", "SaaS operators", "Growing UMKM"],
    },

    services: {
      title: "Services built around the systems you run",
      subtitle:
        "Design, engineering, hosting and support from one team. Pick one piece or hand us the whole thing.",
      stepsTitle: "How an engagement starts",
      stepsDesc: "The first four weeks of most projects, before the full delivery schedule kicks in.",
      steps: [
        { title: "Consult", desc: "We map your workflow, users and constraints, and agree on what success looks like." },
        { title: "Design", desc: "Architecture plan and clickable prototype, reviewed with the people who will use it." },
        { title: "Develop", desc: "Short sprints with a staging link you can open any time, tested as we go." },
        { title: "Launch", desc: "Production deployment, data migration, training and monitoring from day one." },
      ],
      ctaTitle: "Not sure which service you need?",
      ctaDesc: "Describe the problem instead. We will tell you how we would approach it and what it would cost.",
    },

    portfolio: {
      title: "Work",
      subtitle:
        "Systems we designed, built and still operate. Each one started as a conversation about a real business problem.",
      filterAll: "All",
      viewDetails: "Read the case study",
      ctaTitle: "Have a project in mind?",
      ctaDesc: "Tell us what you are building and we will get back to you.",
      ctaBtn: "Start a project",
    },

    about: {
      title: "A small engineering team that ships and stays",
      subtitle:
        "Agilix is a software studio in Bogor. We build and run web platforms for businesses that need them to work every day — at the till, in the back office and in the field.",
      missionTitle: "Mission",
      missionDesc:
        "Turn how a business actually works into software that is reliable, clear to use and cheap to maintain.",
      visionTitle: "Vision",
      visionDesc:
        "Be the technology partner Indonesian businesses keep for years, because their systems keep working.",
      valuesTitle: "What we hold ourselves to",
      values: [
        {
          title: "Built to be maintained",
          desc: "Clear architecture, typed code and tests, so the next change is as cheap as the first.",
        },
        {
          title: "Paid by milestone",
          desc: "Scope is locked before we start and each payment follows a sign-off, so you always know where the project stands.",
        },
        {
          title: "Secure by default",
          desc: "Role-based access, audit trails and encrypted transport are part of the first sprint, not an add-on.",
        },
      ],
    },

    contact: {
      title: "Let’s talk about what you need built",
      subtitle:
        "Send a short description of the project or the problem, and we will reply by email.",

      formTitle: "Send us a message",
      labelName: "Full name",
      placeholderName: "Your name",
      labelEmail: "Work email",
      placeholderEmail: "you@company.com",
      labelSubject: "Subject",
      placeholderSubject: "e.g. POS for three outlets",
      labelMessage: "Message",
      placeholderMessage: "What should the system do, who will use it, and when do you need it?",
      submitBtn: "Send message",
      sendingBtn: "Sending…",
      successMsg: "Message sent. We will reply to the email you entered.",
      errorFallback: "The message could not be sent. Check your connection and try again, or email us directly.",

      infoTitle: "Office",
      locationLabel: "Address",
      locationValue: "Komp. Inkopad, Kec. Tajurhalang\nKab. Bogor 16320",
      emailLabel: "Email",
      emailValue: "agilixsan@gmail.com",
      phoneLabel: "Phone & WhatsApp",
      phoneValue: "0895324435347",

      milestoneTitle: "How a project runs",
      milestoneSubtitle:
        "Eight checkpoints from first call to go-live. Payments are tied to sign-offs, so you only pay for work you have approved.",
    },

    meta: {
      home: {
        title: "Agilix IT Solutions — Web Platforms, POS & Custom Business Software",
        desc: "Agilix is a software house in Bogor, Indonesia that designs, builds and runs web platforms — multi-outlet point of sale, subscription billing and custom business systems.",
      },
      services: {
        title: "Services",
        desc: "Web platforms, point of sale, product design, cloud hosting and ongoing support — one Agilix team from first sketch to production server.",
      },
      portfolio: {
        title: "Work",
        desc: "Case studies of Agilix products running in production: a multi-outlet POS system and a multi-tenant subscription billing console.",
      },
      about: {
        title: "About",
        desc: "Agilix is a small engineering team in Bogor that builds business software and stays on to run it — maintainable code, milestone payments and secure defaults.",
      },
      contact: {
        title: "Contact",
        desc: "Tell Agilix what you need built. Email, call or WhatsApp our team in Bogor, Indonesia, and see the eight milestones every project follows.",
      },
      privacy: {
        title: "Privacy Policy",
        desc: "What the Agilix website collects, why, and how to ask PT Agilix Tech to see, correct or delete your personal data.",
      },
      terms: {
        title: "Terms of Service",
        desc: "How Agilix projects are scoped, paid for by milestone, handed over and supported, including ownership and confidentiality.",
      },
      caseStudy: (name) => `${name} case study`,
      notFound: "Page not found",
      og: {
        headline: "We build the software businesses run on every day.",
        sub: "Web platforms, multi-outlet point of sale and subscription billing — built in Bogor, Indonesia.",
      },
    },

    ui: {
      homeLink: "Agilix — home",
      language: "Language",
      languageNames: { en: "English", id: "Bahasa Indonesia" },
      inProduction: "In production",
      paidSoFar: "Paid so far",
      scrollSteps: "Scroll through the steps",
      stepOf: (n, total, title) => `Step ${n} of ${total}: ${title}`,
      payment: (pct) => `${pct}% payment`,
      allWork: "All work",
      status: "Status",
      timeline: "Timeline",
      type: "Type",
      overview: "Overview",
      whatItDoes: "What it does",
      builtWith: "Built with",
      screens: "Screens",
      openScreens: "Open screenshots",
      signIn: "sign-in screen",
      screenshotOf: (name) => `${name} screenshot`,
      close: "Close",
      prev: "Previous screenshot",
      next: "Next screenshot",
      mapTitle: "Agilix office location on Google Maps",
      heroShots: {
        left: "Agilix Console admin dashboard showing tenants and subscriptions",
        center: "Agilix POS multi-outlet sales report with net sales, gross profit and payment methods",
        right: "Agilix POS cashier shift opening screen",
      },
      whatsappMsg: "Hello Agilix, I'd like to talk about a system or website for my business.",
      whatsappLabel: "Chat on WhatsApp",
      notFoundTitle: "This page doesn’t exist",
      notFoundDesc: "The link may be mistyped or the page has moved. Start again from the home page or browse our work.",
      notFoundHome: "Go to the home page",
      notFoundWork: "Browse our work",
    },

    milestones: [
      {
        title: "Gather requirements",
        payment: null,
        desc: "Discovery sessions on your goals, users, scope and functional specs.",
      },
      {
        title: "Lock requirements",
        payment: null,
        desc: "Scope, architecture, timeline and contract are agreed and signed.",
      },
      {
        title: "Down payment",
        payment: 30,
        desc: "Reserves the engineering team and starts sprint preparation.",
      },
      {
        title: "Development",
        payment: null,
        desc: "Sprints across interface, backend services, integrations and database.",
      },
      {
        title: "Internal testing",
        payment: null,
        desc: "QA, performance checks, bug fixing and security scans.",
      },
      {
        title: "User acceptance (UAT)",
        payment: 20,
        desc: "You review features on staging against the locked requirements.",
      },
      {
        title: "Production acceptance (PAT)",
        payment: 20,
        desc: "Full rehearsal in a production-like environment, including data migration.",
      },
      {
        title: "Go live",
        payment: 30,
        desc: "Production launch, final settlement and handover to warranty support.",
      },
    ],
  },
};


translations.id = id;

export default translations;
