export const personalInfo = {
  name: "Avimora",
  title: "Développeur Full Stack",
  email: "avimorafanir@gmail.com",
  phone: "+261 34 58 769 38",
  location: "Fianarantsoa, Madagascar",
  bio: "Développeur Full Stack passionné avec une expertise en développement moderne d'applications web. Je transforme des idées en produits digitaux performants.",
  resumeUrl: "/CV.pdf",
  social: {
    github: "https://github.com/MoraFaniry",
    linkedin: "https://linkedin.com/in/avimora",
    twitter: "https://twitter.com/avimora",
    email: "mailto:avimorafanir@gmail.com"
  }
};

export const skills = {
  Frontend: [
    { name: 'React.js', level: 95, icon: '⚛️' },
    { name: 'Next.js', level: 90, icon: '▲' },
    { name: 'Tailwind CSS', level: 95, icon: '🎨' },
    { name: 'TypeScript', level: 88, icon: '📘' },
  ],
  Backend: [
    { name: 'Node.js', level: 90, icon: '🟢' },
    { name: 'NestJS', level: 85, icon: '🐱' },
    { name: 'Express.js', level: 90, icon: '🚂' },
    { name: 'PostgreSQL', level: 82, icon: '🐘' },
  ],
  DevOps: [
    { name: 'Docker', level: 80, icon: '🐳' },
    { name: 'Git', level: 92, icon: '📦' },
    { name: 'AWS', level: 75, icon: '☁️' },
    { name: 'CI/CD', level: 78, icon: '🔄' },
  ]
};

export const experiences = [
  {
    position: "Lead Full Stack Developer",
    company: "TechCorp Solutions",
    period: "2022 - Présent",
    location: "Fianarantsoa, Madagascar",
    description: [
      "Développement d'applications web scalables avec React et NestJS",
      "Mise en place d'architectures microservices",
      "Mentorat de 3 développeurs junior",
      "Amélioration des performances de 40%"
    ],
    technologies: ["React", "NestJS", "PostgreSQL", "Docker", "AWS"]
  },
  {
    position: "Full Stack Developer",
    company: "Digital Agency",
    period: "2024 - 2025",
    location: "Fianarantsoa, Madagascar",
    description: [
      "Création de sites e-commerce performants",
      "Intégration d'APIs tierces (Stripe, PayPal)",
      "Optimisation SEO et performances web",
      "Gestion de projets clients"
    ],
    technologies: ["Next.js", "Express", "MongoDB", "Tailwind"]
  },
  {
    position: "Développeur Web Junior",
    company: "StartUp Innovante",
    period: "2023 - 2024",
    location: "Remote",
    description: [
      "Développement de features frontend",
      "Maintenance et debugging",
      "Participation aux code reviews",
      "Apprentissage des best practices"
    ],
    technologies: ["React", "Node.js", "MySQL"]
  }
];

export const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'Full Stack',
    description: 'Plateforme e-commerce complète avec gestion d\'inventaire, paiements Stripe, et dashboard admin.',
    longDescription: 'Une solution e-commerce moderne et scalable offrant une expérience d\'achat fluide. Intégration complète de Stripe pour les paiements, système de gestion d\'inventaire en temps réel, et tableau de bord administrateur avancé avec analytics.',
    image: '🛍️',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe', 'Docker'],
    github: 'https://github.com/avimora/ecommerce',
    demo: 'https://demo.ecommerce.com',
    featured: true,
    stats: {
      users: '10K+',
      performance: '95/100',
      uptime: '99.9%'
    }
  },
  {
    id: 2,
    title: 'Social Media Dashboard',
    category: 'Web App',
    description: 'Dashboard analytique pour réseaux sociaux avec graphiques interactifs et rapports automatisés.',
    longDescription: 'Application de gestion et d\'analyse de réseaux sociaux permettant de centraliser les statistiques de plusieurs plateformes. Visualisations de données avancées, export de rapports PDF, et alertes personnalisées.',
    image: '📊',
    tags: ['React', 'Express.js', 'MongoDB', 'Chart.js', 'Redis'],
    github: 'https://github.com/avimora/dashboard',
    demo: 'https://demo.dashboard.com',
    featured: true,
    stats: {
      users: '5K+',
      performance: '92/100',
      uptime: '99.5%'
    }
  },
  {
    id: 3,
    title: 'Task Management App',
    category: 'SaaS',
    description: 'Application collaborative de gestion de tâches avec temps réel et notifications push.',
    longDescription: 'Outil de productivité pour équipes avec synchronisation en temps réel via WebSockets. Fonctionnalités de collaboration avancées, notifications intelligentes, et intégrations avec Slack et Google Calendar.',
    image: '✅',
    tags: ['Next.js', 'NestJS', 'WebSocket', 'Tailwind', 'Prisma'],
    github: 'https://github.com/avimora/taskapp',
    demo: 'https://demo.taskapp.com',
    featured: true,
    stats: {
      users: '15K+',
      performance: '97/100',
      uptime: '99.8%'
    }
  },
  {
    id: 4,
    title: 'Portfolio Builder',
    category: 'Tool',
    description: 'Générateur de portfolio moderne avec templates personnalisables et déploiement automatique.',
    image: '🎨',
    tags: ['React', 'Node.js', 'Vercel', 'Tailwind'],
    github: 'https://github.com/avimora/portfolio-builder',
    demo: 'https://demo.portfolio.com',
    featured: false,
  },
  {
    id: 5,
    title: 'API REST Documentation',
    category: 'Tool',
    description: 'Outil de documentation interactive pour APIs REST avec tests en ligne.',
    image: '📚',
    tags: ['React', 'Express', 'Swagger', 'TypeScript'],
    github: 'https://github.com/avimora/api-docs',
    demo: 'https://demo.apidocs.com',
    featured: false,
  },
  {
    id: 6,
    title: 'Chat App Real-time',
    category: 'Web App',
    description: 'Application de messagerie instantanée avec appels vidéo et partage de fichiers.',
    image: '💬',
    tags: ['React', 'Socket.io', 'WebRTC', 'Express'],
    github: 'https://github.com/avimora/chat-app',
    demo: 'https://demo.chat.com',
    featured: false,
  }
];

export const testimonials = [
  {
    name: "Marie Dubois",
    position: "CEO chez TechStart",
    avatar: "👩‍💼",
    rating: 5,
    text: "Avimora a transformé notre vision en réalité. Son expertise technique et sa compréhension des besoins business sont exceptionnelles. Le projet a été livré en avance et dépasse nos attentes."
  },
  {
    name: "Pierre Martin",
    position: "CTO chez DigitalCorp",
    avatar: "👨‍💻",
    rating: 5,
    text: "Un développeur full stack exceptionnel ! Code propre, architecture solide, et communication parfaite. Je recommande vivement pour tout projet web ambitieux."
  },
  {
    name: "Sophie Laurent",
    position: "Product Manager",
    avatar: "👩‍🎨",
    rating: 5,
    text: "Travailler avec Avimora a été un plaisir. Il comprend rapidement les enjeux, propose des solutions innovantes et livre un travail de qualité. Un vrai professionnel !"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Les meilleures pratiques React en 2024",
    excerpt: "Découvrez les patterns et techniques modernes pour développer des applications React performantes et maintenables.",
    date: "2024-01-15",
    readTime: "8 min",
    category: "React",
    image: "⚛️",
    slug: "react-best-practices-2024"
  },
  {
    id: 2,
    title: "NestJS : Guide complet pour débutants",
    excerpt: "Apprenez à créer des APIs robustes et scalables avec NestJS, le framework Node.js inspiré d'Angular.",
    date: "2024-01-10",
    readTime: "12 min",
    category: "Backend",
    image: "🐱",
    slug: "nestjs-guide-complet"
  },
  {
    id: 3,
    title: "Tailwind CSS : Astuces de pro",
    excerpt: "Maximisez votre productivité avec ces astuces avancées de Tailwind CSS que tout développeur devrait connaître.",
    date: "2024-01-05",
    readTime: "6 min",
    category: "CSS",
    image: "🎨",
    slug: "tailwind-astuces-pro"
  }
];