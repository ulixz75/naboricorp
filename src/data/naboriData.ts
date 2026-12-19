export type Language = 'es' | 'en';

export type LegalDocId = 'privacy' | 'terms' | 'refunds';

export const BRAND = {
  name: 'NABORI Corp',
  regNumber: '352078',
  regUrl: 'https://www.estado.pr.gov/corporaciones',
  address: 'Brighton Country Club, Dorado, PR 00646',
  phones: ['727-426-4414', '813-816-2624'],
  whatsappUrl:
    'https://wa.me/17274264414?text=Hola%2C%20me%20interesa%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20NABORI%20Corp.',
  whatsappCdanUrl:
    'https://wa.me/17274264414?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20CDAN%20y%20preparaci%C3%B3n%20College%20Board%20%2F%20SAT.',
  email: 'naboricorp6@gmail.com',
  bookingUrl:
    'https://bookings.setmore.com/scheduleappointment/1f0a34aa-4436-4fda-8967-6a435b503d83',
  googleReviewUrl: 'https://g.page/r/CaxfeUbwAVkKEAE/review',
  clubVipUrl: 'https://tally.so/r/NpNrb0',
  jotformEduTherapyUrl: 'https://form.jotform.com/252265034696057',
  athMovilNumber: '727-426-4414',
  athFormsAppId: '6a0f3fdea7a40272eff031cf',
  athFormsAppUrl: 'https://eu.forms.app/nbrservices/untitled-form',
  stripePricingTableId: 'prctbl_1TYpMJKb3IsDzrkBcY5CuVlF',
  stripePublishableKey:
    'pk_live_51Ibv2pKb3IsDzrkBXlAxacRVbO07k8tIxqxW8pRfdoRYxvDPOkCaEfgRpoYt9lqJdRu0LiXZt0FlIjj4UMboEBEl00RtWmdhYO',
  ecosystem: [
    { label: 'CDAN', url: 'https://nabori-cdan.ai.studio/' },
    { label: 'PAA Prep', url: 'https://redbook-paa.vercel.app/' },
    { label: 'Mathlab', url: 'https://matlab.ai.studio' },
    { label: 'Editorial Arcus', url: 'https://arcus-editorial.vercel.app/' },
  ],
  socials: [
    { label: 'Facebook', url: 'https://www.facebook.com/NaboriCorp' },
    { label: 'Instagram', url: 'https://www.instagram.com/naboriservices/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@naboricorp.3837' },
  ],
} as const;

export interface ServicePillar {
  id: 'tutoring' | 'college-prep' | 'homeschool' | 'therapy';
  index: string;
  title: Record<Language, string>;
  audience: Record<Language, string>;
  summary: Record<Language, string>;
  outcomes: Record<Language, string[]>;
  modality: Record<Language, string>;
  ctaLabel: Record<Language, string>;
  targetSection: 'pricing' | 'cdan';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'tutoring',
    index: '01.',
    title: {
      es: 'Tutorías Personalizadas 1 a 1',
      en: '1-on-1 Personalized Tutoring',
    },
    audience: {
      es: 'Kindergarten a Universidad · Todas las materias',
      en: 'Kindergarten to University · All core subjects',
    },
    summary: {
      es: 'Refuerzo académico en Matemáticas, Español, Inglés y Ciencias adaptado al ritmo real y estilo de aprendizaje del estudiante.',
      en: 'Targeted instruction in Math, Spanish, English, and Sciences tailored to each student’s pace and learning profile.',
    },
    outcomes: {
      es: [
        'Plan individual tras evaluación diagnóstica sin costo',
        'Acompañamiento semanal en tareas, destrezas y exámenes',
        'Informe mensual de progreso para padres y tutores',
      ],
      en: [
        'Individualized study plan after complimentary diagnostic',
        'Weekly support with coursework, foundational gaps, and exams',
        'Monthly progress summary shared with parents or guardians',
      ],
    },
    modality: {
      es: 'Online en vivo · Presencial en Puerto Rico',
      en: 'Live online · In-person in Puerto Rico',
    },
    ctaLabel: {
      es: 'Ver tarifas',
      en: 'View rates',
    },
    targetSection: 'pricing',
  },
  {
    id: 'college-prep',
    index: '02.',
    title: {
      es: 'Preparación College Board (PAA) y SAT',
      en: 'College Board (PAA) & SAT Prep',
    },
    audience: {
      es: 'Escuela Superior · Admisión Universitaria',
      en: 'High School · University Admissions',
    },
    summary: {
      es: 'Repaso individual no grupal guiado por especialistas certificados y reforzado con práctica adaptativa en nuestra plataforma CDAN.',
      en: 'Individualized non-group test prep led by certified specialists and reinforced with adaptive practice inside CDAN.',
    },
    outcomes: {
      es: [
        'Diagnóstico por destreza en Razonamiento Matemático y Verbal',
        'Estrategias de manejo de tiempo bajo formato real de examen',
        'Paquetes flexibles de 1, 4, 8 o 10 sesiones individuales',
      ],
      en: [
        'Skill-level diagnostics in Math and Verbal Reasoning',
        'Timed test-taking strategies modeled on official exams',
        'Flexible 1, 4, 8, or 10 individual session packages',
      ],
    },
    modality: {
      es: '1 a 1 Online + Acceso a CDAN',
      en: '1-on-1 Online + CDAN Access',
    },
    ctaLabel: {
      es: 'Probar diagnóstico CDAN',
      en: 'Try CDAN diagnostic',
    },
    targetSection: 'cdan',
  },
  {
    id: 'homeschool',
    index: '03.',
    title: {
      es: 'Homeschooling Estructurado',
      en: 'Structured Homeschooling',
    },
    audience: {
      es: 'Familias en Puerto Rico y EE. UU.',
      en: 'Families in Puerto Rico & the US',
    },
    summary: {
      es: 'Acompañamiento curricular completo con dosificación académica, evaluación continua y Hojas de Progreso mensuales.',
      en: 'Full curricular guidance featuring structured pacing, continuous assessment, and monthly Progress Reports.',
    },
    outcomes: {
      es: [
        'Diseño curricular bilingüe ajustado a metas familiares',
        'Hojas de Progreso y evidencia académica mensual',
        'Supervisión docente especializada para cada etapa escolar',
      ],
      en: [
        'Bilingual curriculum alignment built around family goals',
        'Monthly Progress Sheets and documented academic evidence',
        'Dedicated educator oversight across every grade stage',
      ],
    },
    modality: {
      es: 'Remoto personalizado · Seguimiento mensual',
      en: 'Personalized remote · Monthly tracking',
    },
    ctaLabel: {
      es: 'Agendar orientación',
      en: 'Book consultation',
    },
    targetSection: 'pricing',
  },
  {
    id: 'therapy',
    index: '04.',
    title: {
      es: 'Terapia Educativa y del Habla y Lenguaje',
      en: 'Educational & Speech-Language Therapy',
    },
    audience: {
      es: 'Intervención especializada · Evaluación clínica',
      en: 'Specialized intervention · Clinical evaluation',
    },
    summary: {
      es: 'Intervención dirigida por especialistas en Educación Especial y Patología del Habla para potenciar habilidades cognitivas, lectoescritura y comunicación.',
      en: 'Specialist-led intervention in Special Education and Speech Pathology to strengthen cognitive, literacy, and communication skills.',
    },
    outcomes: {
      es: [
        'Evaluación inicial del habla y lenguaje (60 min con informe)',
        'Terapia educativa (45 min) y terapia del habla (30 o 45 min)',
        'Coordinación de citas en modalidad remota o en oficina en PR',
      ],
      en: [
        'Initial Speech-Language Evaluation (60 min with full report)',
        'Educational Therapy (45 min) & Speech Therapy (30 or 45 min)',
        'Remote or in-office scheduling across Puerto Rico',
      ],
    },
    modality: {
      es: 'Remoto · Oficina de especialista en PR',
      en: 'Remote · Specialist office in PR',
    },
    ctaLabel: {
      es: 'Ver tarifas por sesión',
      en: 'View session rates',
    },
    targetSection: 'pricing',
  },
];

export interface RatePlan {
  id: 'tutoring' | 'homeschooling' | 'exam-prep' | 'college-board';
  name: Record<Language, string>;
  badge?: Record<Language, string>;
  price: string;
  priceUnit: Record<Language, string>;
  priceNote: Record<Language, string>;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
  ctaLabel: Record<Language, string>;
  stripeUrl: string;
  highlighted?: boolean;
}

export const RATE_PLANS: RatePlan[] = [
  {
    id: 'tutoring',
    name: {
      es: 'Tutorías',
      en: 'Tutoring',
    },
    badge: {
      es: 'Más popular',
      en: 'Most popular',
    },
    price: '$22',
    priceUnit: {
      es: 'USD / sesión',
      en: 'USD / session',
    },
    priceNote: {
      es: 'Sesiones de 50 minutos',
      en: '50-minute sessions',
    },
    description: {
      es: 'Tutorías académicas remotas y personalizadas para estudiantes desde K-12 hasta nivel universitario, con apoyo en matemáticas, ciencias, idiomas y otras materias fundamentales. Sesiones interactivas en línea, adaptadas a las necesidades y ritmo de cada estudiante.',
      en: 'Remote, personalized academic tutoring for K-12 through university students, supporting math, science, languages, and other core subjects. Interactive online sessions tailored to each student’s needs and pace.',
    },
    features: {
      es: [
        'Sesión personalizada 1-a-1 con tutor especializado',
        'Material de estudio adaptado a nivel del estudiante',
        'Acceso a banco de ejercicios interactivos (plataforma propia)',
        'Seguimiento académico con reportes mensuales',
        'Asistente IA para aclarar dudas entre sesiones (disponible 24/7)',
        'Generador de resúmenes automáticos de temas después de cada clase',
        'Preguntas generadas por IA basadas en los temas de la sesión',
        'Análisis de errores automático: IA detecta patrones de dificultad',
      ],
      en: [
        'Personalized 1-on-1 session with a specialized tutor',
        'Study materials adapted to the student’s level',
        'Access to interactive exercise bank (proprietary platform)',
        'Academic tracking with monthly reports',
        'AI assistant to clarify questions between sessions (available 24/7)',
        'Automatic topic summary generator after each class',
        'AI-generated practice questions based on session topics',
        'Automatic error analysis: AI detects difficulty patterns',
      ],
    },
    ctaLabel: {
      es: 'Pagar en Stripe',
      en: 'Pay with Stripe',
    },
    stripeUrl:
      'https://checkout.stripe.com/c/pay/prctbl_1TYpMJKb3IsDzrkBcY5CuVlF/prctblitm_Vq08XfNhx9hYZh#fidkdWxOYHwnPyd1blppbHNgWjA0TGdzN3VOZzZMdkF%2Fd25HXWlEfWRmV1NnSjUybj1xTH10fVI9dVdjYWpXXH1zQVVKbkZkQGNiV3VqXHE8aXRPYVdwNUlsXV9xNUNpTG9vMVBIZ2pAR0BpNTVXcVJoYW1cSid4JSUl',
    highlighted: true,
  },
  {
    id: 'homeschooling',
    name: {
      es: 'Homeschooling',
      en: 'Homeschooling',
    },
    price: '$25',
    priceUnit: {
      es: 'USD / sesión',
      en: 'USD / session',
    },
    priceNote: {
      es: 'Sesiones de 80 minutos · Reserva mínima: 4 sesiones',
      en: '80-minute sessions · Minimum booking: 4 sessions',
    },
    description: {
      es: 'Servicios integrales de homeschooling con apoyo educativo estructurado, planes de estudio personalizados, seguimiento académico y acompañamiento remoto para estudiantes de diferentes niveles educativos.',
      en: 'Comprehensive homeschooling services with structured educational support, personalized study plans, academic tracking, and remote guidance for students across grade levels.',
    },
    features: {
      es: [
        'Sesión extendida 1-a-1 para múltiples materias',
        'Currículo personalizado alineado a objetivos educativos',
        'Planificación semanal de aprendizaje',
        'Evaluaciones formativas y progresivas',
        'Planes de aprendizaje generados por IA (adaptativos)',
        'Sistema de recomendaciones para ajustar ritmo y dificultad',
        'Portafolio digital de progreso',
        'Aclaración de dudas vía chat con IA entre sesiones',
      ],
      en: [
        'Extended 1-on-1 session covering multiple subjects',
        'Personalized curriculum aligned with educational goals',
        'Weekly learning planning',
        'Formative and progressive assessments',
        'AI-generated adaptive learning plans',
        'Recommendation system to adjust pace and difficulty',
        'Digital progress portfolio',
        'Question support via AI chat between sessions',
      ],
    },
    ctaLabel: {
      es: 'Pagar en Stripe',
      en: 'Pay with Stripe',
    },
    stripeUrl:
      'https://checkout.stripe.com/c/pay/prctbl_1TYpMJKb3IsDzrkBcY5CuVlF/prctblitm_Vq08v3pWruAZKk#fidkdWxOYHwnPyd1blppbHNgWjA0TGdzN3VOZzZMdkF%2Fd25HXWlEfWRmV1NnSjUybj1xTH10fVI9dVdjYWpXXH1zQVVKbkZkQGNiV3VqXHE8aXRPYVdwNUlsXV9xNUNpTG9vMVBIZ2pAR0BpNTVXcVJoYW1cSid4JSUl',
  },
  {
    id: 'exam-prep',
    name: {
      es: 'Preparación para exámenes',
      en: 'Exam Preparation',
    },
    price: '$25',
    priceUnit: {
      es: 'USD / sesión',
      en: 'USD / session',
    },
    priceNote: {
      es: 'Sesiones de 60 minutos',
      en: '60-minute sessions',
    },
    description: {
      es: 'Preparación profesional para exámenes académicos y de admisión, ofreciendo prácticas guiadas, simulaciones, refuerzo de conocimientos y técnicas efectivas para mejorar resultados en pruebas escolares y universitarias.',
      en: 'Professional preparation for academic and admissions exams, featuring guided practice, mock exams, content reinforcement, and effective techniques to boost school and university test scores.',
    },
    features: {
      es: [
        'Sesiones online enfocadas en preparación para exámenes y refuerzo académico',
        'Plan de estudio personalizado según el tema y nivel del estudiante',
        'Material de repaso resumido y organizado para estudiar de forma eficiente',
        'Acceso a ejercicios prácticos y preguntas de evaluación interactivas',
        'Simulacros de examen para practicar antes de la fecha oficial',
        'Seguimiento del progreso y detección de temas que requieren más atención',
        'Análisis inteligente de errores: identifica patrones y áreas débiles',
        'Recomendaciones automáticas de estudio según el desempeño del estudiante',
        'Técnicas y estrategias para mejorar la preparación y el rendimiento en exámenes',
      ],
      en: [
        'Online sessions focused on exam prep and academic reinforcement',
        'Personalized study plan tailored to topic and student level',
        'Summarized, organized review materials for efficient studying',
        'Access to practice exercises and interactive assessment questions',
        'Mock exams to practice ahead of the official test date',
        'Progress tracking and detection of topics needing more attention',
        'Smart error analysis identifying patterns and weak areas',
        'Automated study recommendations based on student performance',
        'Techniques and strategies to improve exam readiness and performance',
      ],
    },
    ctaLabel: {
      es: 'Pagar en Stripe',
      en: 'Pay with Stripe',
    },
    stripeUrl:
      'https://checkout.stripe.com/c/pay/prctbl_1TYpMJKb3IsDzrkBcY5CuVlF/prctblitm_Vq089Aba4BVSuy#fidkdWxOYHwnPyd1blppbHNgWjA0TGdzN3VOZzZMdkF%2Fd25HXWlEfWRmV1NnSjUybj1xTH10fVI9dVdjYWpXXH1zQVVKbkZkQGNiV3VqXHE8aXRPYVdwNUlsXV9xNUNpTG9vMVBIZ2pAR0BpNTVXcVJoYW1cSid4JSUl',
  },
  {
    id: 'college-board',
    name: {
      es: 'Repaso de College Board',
      en: 'College Board Prep',
    },
    price: '$30',
    priceUnit: {
      es: 'USD / hora',
      en: 'USD / hour',
    },
    priceNote: {
      es: '4 horas* completas · Total: $120.00',
      en: '4 full hours* · Total: $120.00',
    },
    description: {
      es: 'Programas especializados de repaso y preparación para exámenes del College Board, incluyendo SAT®, PSAT®, AP® y evaluaciones estandarizadas, con estrategias académicas enfocadas en maximizar el rendimiento del estudiante.',
      en: 'Specialized review and preparation programs for College Board exams, including SAT®, PSAT®, AP®, and standardized assessments, with academic strategies focused on maximizing student performance.',
    },
    features: {
      es: [
        'Coaching especializado SAT/PAA con estrategia comprobada',
        'Análisis detallado de fortalezas y áreas de mejora',
        'Pruebas de práctica oficial y evaluaciones simuladas',
        'Técnicas de time management y test-taking strategies',
        'Análisis predictivo de score con IA (estimación de puntuación final)',
        'Plan de estudio dinámico: IA ajusta focus según debilidades detectadas',
        'Análisis de ensayos con feedback automático (escritura + estructura)',
        'Banco de ejercicios categorizados + recomendaciones personalizadas',
        'Reporte de progreso semanal',
        '*Horas adicionales después de 4 h: $23 por cada hora solicitada.',
      ],
      en: [
        'Specialized SAT/PAA coaching with proven strategy',
        'Detailed analysis of strengths and areas for improvement',
        'Official practice tests and simulated evaluations',
        'Time management and test-taking strategies',
        'Predictive score analysis with AI (estimated final score)',
        'Dynamic study plan: AI adjusts focus based on detected weaknesses',
        'Essay analysis with automated feedback (writing + structure)',
        'Categorized exercise bank + personalized recommendations',
        'Weekly progress report',
        '*Additional hours after 4 hrs: $23 per requested hour.',
      ],
    },
    ctaLabel: {
      es: 'Pagar en Stripe',
      en: 'Pay with Stripe',
    },
    stripeUrl:
      'https://checkout.stripe.com/c/pay/prctbl_1TYpMJKb3IsDzrkBcY5CuVlF/prctblitm_Vq08YssoNHe1Au#fidkdWxOYHwnPyd1blppbHNgWjA0TGdzN3VOZzZMdkF%2Fd25HXWlEfWRmV1NnSjUybj1xTH10fVI9dVdjYWpXXH1zQVVKbkZkQGNiV3VqXHE8aXRPYVdwNUlsXV9xNUNpTG9vMVBIZ2pAR0BpNTVXcVJoYW1cSid4JSUl',
  },
];

export interface SpecializedOption {
  label: Record<Language, string>;
  price: string;
  stripeUrl: string;
}

export interface SpecializedService {
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  priceSummary: string;
  modality: Record<Language, string>;
  bullets: Record<Language, string[]>;
  options: SpecializedOption[];
  secondaryBookingUrl?: string;
}

export const SPECIALIZED_SERVICES: SpecializedService[] = [
  {
    id: 'edu-therapy',
    title: {
      es: 'Terapia Educativa',
      en: 'Educational Therapy',
    },
    subtitle: {
      es: 'Sesión individual de 45 minutos',
      en: '45-minute 1-on-1 session',
    },
    priceSummary: '$32 / sesión',
    modality: {
      es: 'Remoto y/o presencial',
      en: 'Remote or in-person',
    },
    bullets: {
      es: [
        'Plan adaptado a habilidades cognitivas y lectoescritura',
        'Refuerzo escolar estructurado e informe de progreso',
        'Ideal para rezago académico o necesidades específicas',
      ],
      en: [
        'Intervention tailored to cognitive & literacy skills',
        'Structured academic reinforcement with progress tracking',
        'Designed for learning gaps and special education needs',
      ],
    },
    options: [
      {
        label: { es: 'Sesión individual · 45 minutos', en: 'Single session · 45 minutes' },
        price: '$32',
        stripeUrl: 'https://buy.stripe.com/6oUaEYc421KY2Ud2zzcQU06',
      },
    ],
    secondaryBookingUrl: BRAND.jotformEduTherapyUrl,
  },
  {
    id: 'speech-therapy',
    title: {
      es: 'Terapia del Habla y Lenguaje',
      en: 'Speech & Language Therapy',
    },
    subtitle: {
      es: 'Sesiones de 30 o 45 minutos',
      en: '30 or 45-minute sessions',
    },
    priceSummary: '$32 – $42',
    modality: {
      es: 'Remoto y/o oficina de especialista en PR',
      en: 'Remote or specialist office in PR',
    },
    bullets: {
      es: [
        'Estrategias prácticas para comunicación cotidiana',
        'Seguimiento continuo con la licenciada especialista',
        'Coordinación de horario vía WhatsApp tras el pago',
      ],
      en: [
        'Practical strategies for everyday communication',
        'Continuous follow-up with licensed specialist',
        'Direct scheduling coordination after checkout',
      ],
    },
    options: [
      {
        label: { es: 'Sesión de 30 minutos', en: '30-minute session' },
        price: '$32',
        stripeUrl: 'https://buy.stripe.com/dRm5kE7NMexKfGZ2zzcQU08',
      },
      {
        label: { es: 'Sesión de 45 minutos', en: '45-minute session' },
        price: '$42',
        stripeUrl: 'https://buy.stripe.com/cNi3cwgki75i9iB7TTcQU07',
      },
    ],
  },
  {
    id: 'speech-eval',
    title: {
      es: 'Evaluación del Habla',
      en: 'Speech Evaluation',
    },
    subtitle: {
      es: 'Diagnóstico inicial completo · 60 minutos',
      en: 'Comprehensive initial diagnostic · 60 minutes',
    },
    priceSummary: '$80 única vez',
    modality: {
      es: 'Remoto y/o oficina de especialista en PR',
      en: 'Remote or specialist office in PR',
    },
    bullets: {
      es: [
        'Informe clínico detallado con hallazgos',
        'Recomendaciones profesionales y plan de acción',
        'Duración de 1 hora con especialista certificada',
      ],
      en: [
        'Detailed diagnostic report with findings',
        'Professional recommendations and action plan',
        '60-minute assessment with certified specialist',
      ],
    },
    options: [
      {
        label: { es: 'Evaluación completa · 60 minutos', en: 'Full evaluation · 60 minutes' },
        price: '$80',
        stripeUrl: 'https://buy.stripe.com/6oU28s4BAdtG2Ud4HHcQU03',
      },
    ],
  },
  {
    id: 'college-board-prep',
    title: {
      es: 'Repaso College Board / PAA',
      en: 'College Board / PAA Prep',
    },
    subtitle: {
      es: 'Repaso 1 a 1 NO grupal por paquetes',
      en: '1-on-1 non-group prep packages',
    },
    priceSummary: 'Por sesión o paquete',
    modality: {
      es: '100% Online · Especialistas certificados',
      en: '100% Online · Certified specialists',
    },
    bullets: {
      es: [
        'Enfoque exclusivo en las áreas de mayor impacto en tu nota',
        'Práctica guiada en matemáticas, redacción y lectura',
        'Elige desde 1 sesión regular hasta paquete de 10 sesiones',
      ],
      en: [
        'Targeted focus on highest-impact score areas',
        'Guided practice across math, writing, and reading',
        'Choose from a single session up to a 10-session pack',
      ],
    },
    options: [
      {
        label: { es: 'Sesión regular individual', en: 'Single regular session' },
        price: 'Stripe Checkout',
        stripeUrl: 'https://buy.stripe.com/5kQ9AU1pofBOeCV0rrcQU0c',
      },
      {
        label: { es: 'Paquete de 4 sesiones', en: '4-session package' },
        price: 'Stripe Checkout',
        stripeUrl: 'https://buy.stripe.com/9B6fZi4BAdtG52l8XXcQU09',
      },
      {
        label: { es: 'Paquete de 8 sesiones', en: '8-session package' },
        price: 'Stripe Checkout',
        stripeUrl: 'https://buy.stripe.com/cNi6oI3xw0GUdyR6PPcQU0a',
      },
      {
        label: { es: 'Paquete de 10 sesiones', en: '10-session package' },
        price: 'Stripe Checkout',
        stripeUrl: 'https://buy.stripe.com/00w9AUd86ahufGZa21cQU0b',
      },
    ],
  },
];

export interface DiagnosticQuestion {
  id: number;
  category: Record<Language, string>;
  prompt: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    category: { es: 'Álgebra · PAA / SAT', en: 'Algebra · PAA / SAT' },
    prompt: {
      es: 'Si f(x) = 2x + 3, ¿cuál es el valor de f(4)?',
      en: 'If f(x) = 2x + 3, what is the value of f(4)?',
    },
    options: {
      es: ['11', '10', '9', '8'],
      en: ['11', '10', '9', '8'],
    },
    correctIndex: 0,
    explanation: {
      es: 'Sustituyendo x = 4: f(4) = 2(4) + 3 = 8 + 3 = 11.',
      en: 'Substituting x = 4 gives f(4) = 2(4) + 3 = 8 + 3 = 11.',
    },
  },
  {
    id: 2,
    category: { es: 'Geometría · College Board', en: 'Geometry · College Board' },
    prompt: {
      es: 'El largo de un rectángulo es el doble de su ancho. Si su perímetro es 36 unidades, ¿cuál es su área?',
      en: 'A rectangle’s length is twice its width. If its perimeter is 36 units, what is its area?',
    },
    options: {
      es: ['48 unidades²', '72 unidades²', '96 unidades²', '108 unidades²'],
      en: ['48 sq units', '72 sq units', '96 sq units', '108 sq units'],
    },
    correctIndex: 1,
    explanation: {
      es: '2(w + 2w) = 36 → 6w = 36 → w = 6 y largo = 12. Área = 6 × 12 = 72.',
      en: '2(w + 2w) = 36 → 6w = 36 → w = 6 and length = 12. Area = 6 × 12 = 72.',
    },
  },
  {
    id: 3,
    category: { es: 'Vocabulario en Contexto', en: 'Vocabulary in Context' },
    prompt: {
      es: '¿Cuál de las siguientes palabras es el mejor sinónimo de «perspicaz»?',
      en: 'Which word is closest in meaning to "perspicacious"?',
    },
    options: {
      es: ['Ingenuo', 'Sagaz', 'Tímido', 'Irreflexivo'],
      en: ['Naive', 'Astute', 'Timid', 'Hasty'],
    },
    correctIndex: 1,
    explanation: {
      es: '«Perspicaz» describe a quien percibe detalles con agudeza y claridad, equivalente a «sagaz».',
      en: '"Perspicacious" refers to having keen mental discernment and insight, matching "astute".',
    },
  },
  {
    id: 4,
    category: { es: 'Razonamiento Cuantitativo', en: 'Quantitative Reasoning' },
    prompt: {
      es: 'El promedio de cuatro números es 30. Tres de ellos son 45, 30 y 25. ¿Cuál es el cuarto número?',
      en: 'The average of four numbers is 30. Three of them are 45, 30, and 25. What is the fourth number?',
    },
    options: {
      es: ['100', '35', '20', '40'],
      en: ['100', '35', '20', '40'],
    },
    correctIndex: 2,
    explanation: {
      es: 'La suma total debe ser 4 × 30 = 120. Como 45 + 30 + 25 = 100, el cuarto número es 120 − 100 = 20.',
      en: 'The total sum must be 4 × 30 = 120. Since 45 + 30 + 25 = 100, the fourth number is 120 − 100 = 20.',
    },
  },
];

export interface TestimonialItem {
  name: string;
  role: Record<Language, string>;
  program: Record<Language, string>;
  quote: Record<Language, string>;
  outcome: Record<Language, string>;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'María González',
    role: {
      es: 'Madre de estudiante de escuela elemental (8 años)',
      en: 'Mother of elementary student (age 8)',
    },
    program: {
      es: 'Terapia Educativa · Online',
      en: 'Educational Therapy · Online',
    },
    quote: {
      es: 'Desde que comenzamos con las sesiones 1 a 1 notamos un cambio enorme en la seguridad de nuestro hijo al leer y resolver problemas matemáticos.',
      en: 'Since starting 1-on-1 sessions, we saw a dramatic improvement in our son’s confidence with reading and math problem-solving.',
    },
    outcome: {
      es: 'Mayor autonomía en tareas en 8 semanas',
      en: 'Independent homework routine in 8 weeks',
    },
  },
  {
    name: 'Carlos Rodríguez',
    role: {
      es: 'Padre de estudiante de escuela superior (16 años)',
      en: 'Father of high school student (age 16)',
    },
    program: {
      es: 'Repaso College Board (PAA) + CDAN',
      en: 'College Board (PAA) Prep + CDAN',
    },
    quote: {
      es: 'Cada sesión estuvo cuidadosamente planificada según el diagnóstico inicial. Mi hija llegó al examen con dominio del tiempo y mucha tranquilidad.',
      en: 'Every session was tailored to her diagnostic gaps. My daughter walked into exam day with clear pacing and real confidence.',
    },
    outcome: {
      es: 'Preparación integral en Matemáticas y Verbal',
      en: 'Full Math & Verbal test readiness',
    },
  },
  {
    name: 'Laura Martínez',
    role: {
      es: 'Madre de estudiante de nivel intermedio (10 años)',
      en: 'Mother of intermediate student (age 10)',
    },
    program: {
      es: 'Homeschooling & Seguimiento Mensual',
      en: 'Homeschooling & Monthly Oversight',
    },
    quote: {
      es: 'Lo que más valoramos es la comunicación constante con la Dra. Vega y las Hojas de Progreso. Siempre sabemos exactamente qué destrezas domina.',
      en: 'What we value most is constant communication with Dr. Vega and the monthly Progress Sheets. We always know what skills are mastered.',
    },
    outcome: {
      es: 'Seguimiento curricular documentado mes a mes',
      en: 'Documented monthly academic tracking',
    },
  },
];
