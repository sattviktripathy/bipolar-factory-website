import type {
  NavLink,
  Product,
  Service,
  PartnershipPillar,
  Testimonial,
  FAQ,
  CaseStudy,
  Value,
  CompanyInfo,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Technology Partnership", href: "/technology-partnership" },
  { label: "About", href: "/about" },
  {
    label: "Careers",
    href: "https://bipolarfactory.zohorecruit.in/jobs/Careers",
    external: true,
  },
  { label: "Case Studies", href: "/case-studies" },
];

export const PRODUCTS: Product[] = [
  {
    id: "oly-store-sync",
    name: "OLY Store Sync",
    tagline: "Real-time shoplifting detection",
    description:
      "OLY Store Sync is an AI-powered real-time shoplifting detection system designed to protect retail stores. Using advanced computer vision and deep learning algorithms, it monitors store footage continuously to identify suspicious behavior and potential theft in real-time, alerting store personnel instantly.",
    features: [
      "Real-time surveillance monitoring",
      "AI-powered theft detection",
      "Instant alert notifications",
      "Cloud-based analytics dashboard",
      "Multi-camera support",
      "Retail footprint analytics",
    ],
    videoSrc: "/videos/oly-store-sync.mp4",
    imageSrc: "/images/products/oly-store-sync.jpg",
    cardImageSrc: "/images/products/oly-store-sync-card.jpg",
    websiteUrl: "https://olystoresync.com",
  },
  {
    id: "oly-control-center",
    name: "OLY Control Center",
    tagline: "Centralized IoT management",
    description:
      "OLY Control Center is a comprehensive IoT management platform that provides centralized control over connected devices and systems. Built for enterprise-scale deployments, it offers real-time monitoring, automated workflows, and intelligent analytics to streamline operations across multiple locations.",
    features: [
      "Centralized device management",
      "Real-time monitoring dashboards",
      "Automated workflow triggers",
      "Enterprise-grade security",
      "Multi-location support",
      "Predictive maintenance alerts",
    ],
    videoSrc: "/videos/oly-control-center.mp4",
    imageSrc: "/images/products/oly-control-center.jpg",
    cardImageSrc: "/images/products/oly-control-center-card.jpg",
    websiteUrl: "https://olycontrolcenter.com",
  },
  {
    id: "metawood",
    name: "Metawood",
    tagline: "Immersive AR/VR experiences",
    description:
      "Metawood is a cutting-edge AR/VR platform that enables businesses to create immersive, interactive experiences. From virtual showrooms to augmented reality product visualization, Metawood bridges the gap between physical and digital worlds, transforming how customers interact with products and spaces.",
    features: [
      "Augmented Reality visualization",
      "Virtual showroom creation",
      "3D product configurators",
      "Cross-platform compatibility",
      "Interactive experiences",
      "Real-time rendering engine",
    ],
    videoSrc: "/videos/metawood.mp4",
    imageSrc: "/images/products/metawood-card.jpg",
    cardImageSrc: "/images/products/metawood-card.jpg",
    websiteUrl: "https://metawood.in",
  },
];

export const SERVICES: Service[] = [
  {
    id: "technical-consulting",
    title: "Technical Consulting",
    description:
      "Strategic technology advisory to help you navigate complex technical decisions. We assess your current infrastructure, identify bottlenecks, and architect solutions that align with your business goals and growth trajectory.",
    icon: "Lightbulb",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description:
      "End-to-end digital transformation services that modernize legacy systems and processes. We help organizations embrace cloud-native architectures, automate workflows, and build data-driven decision-making capabilities.",
    icon: "Layers",
  },
  {
    id: "research-development",
    title: "Research & Development",
    description:
      "Cutting-edge R&D partnerships in AI/ML, computer vision, IoT, and emerging technologies. We collaborate closely to prototype, validate, and scale innovative solutions from concept to production.",
    icon: "FlaskConical",
  },
  {
    id: "custom-app-development",
    title: "Custom Application Development",
    description:
      "Bespoke software development tailored to your unique requirements. From web and mobile applications to enterprise platforms, we build scalable, maintainable solutions using modern technology stacks.",
    icon: "Code",
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Cloud architecture design, migration, and management across AWS, Azure, and GCP. We implement CI/CD pipelines, container orchestration, and infrastructure-as-code for reliable, scalable deployments.",
    icon: "Cloud",
  },
  {
    id: "ai-ml-solutions",
    title: "AI & Machine Learning Solutions",
    description:
      "Custom AI/ML model development, training, and deployment. From computer vision and NLP to predictive analytics, we build intelligent systems that transform raw data into actionable insights.",
    icon: "Brain",
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance & Testing",
    description:
      "Comprehensive QA services including automated testing, performance testing, security audits, and continuous quality monitoring to ensure your software meets the highest standards of reliability.",
    icon: "ShieldCheck",
  },
];

export const PARTNERSHIP_PILLARS: PartnershipPillar[] = [
  {
    id: "dedicated-team",
    title: "Dedicated Development Team",
    description:
      "Get a fully integrated development team that works exclusively on your project, operating as a seamless extension of your in-house capabilities.",
    icon: "Users",
  },
  {
    id: "agile-methodology",
    title: "Agile Methodology",
    description:
      "We follow agile development practices with iterative sprints, continuous feedback loops, and transparent project management for maximum efficiency.",
    icon: "Zap",
  },
  {
    id: "research-partnership",
    title: "Research Partnership",
    description:
      "Collaborate on emerging technology research with our R&D team. From proof-of-concept to production, we explore innovative solutions together.",
    icon: "Microscope",
  },
  {
    id: "scalable-training",
    title: "Scalable Training",
    description:
      "Comprehensive training programs to upskill your team on new technologies, frameworks, and best practices, ensuring long-term self-sufficiency.",
    icon: "GraduationCap",
  },
  {
    id: "quality-software",
    title: "Quality Software",
    description:
      "We deliver production-grade software with clean architecture, comprehensive testing, thorough documentation, and adherence to industry best practices.",
    icon: "Award",
  },
  {
    id: "ip-security",
    title: "IP Security",
    description:
      "Your intellectual property is protected with enterprise-grade security protocols, NDAs, secure development environments, and strict access controls.",
    icon: "Lock",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "zigma",
    quote:
      "Bipolar Factory has been an exceptional technology partner for Zigma. Their team brought deep technical expertise and a genuine commitment to understanding our business needs. The solutions they delivered exceeded our expectations in both quality and innovation.",
    author: "Boopathy Dharmaraj",
    role: "CEO",
    company: "Zigma",
    imageSrc: "/images/clients/testimonial-1.png",
  },
  {
    id: "wota",
    quote:
      "Working with Bipolar Factory on our digital transformation journey was transformative. Their agile approach and deep understanding of emerging technologies helped us modernize our operations and achieve measurable results within tight timelines.",
    author: "Elavarasu Arumugham",
    role: "Director",
    company: "WoTA",
    imageSrc: "/images/clients/testimonial-2.png",
  },
  {
    id: "inet",
    quote:
      "The team at Bipolar Factory demonstrated outstanding technical capability and professionalism throughout our engagement. Their AI and machine learning solutions have given us a significant competitive advantage in the security domain.",
    author: "Gajapathy Chakravarthy",
    role: "Managing Director",
    company: "iNET Secure Labs",
    imageSrc: "/images/clients/testimonial-3.png",
  },
];

export const FAQ_ITEMS: FAQ[] = [
  {
    question: "What industries do you specialize in?",
    answer:
      "We have deep expertise across Retail, Manufacturing, Civil Aviation, Road Safety, Entertainment, and Waste Management sectors. Our cross-industry experience allows us to bring innovative approaches and best practices from diverse domains to solve unique challenges.",
  },
  {
    question: "How does your technology partnership model work?",
    answer:
      "Our technology partnership model is designed to integrate seamlessly with your organization. We start with a discovery phase to understand your goals, then assemble a dedicated team tailored to your needs. We follow agile methodology with regular sprints, transparent communication, and iterative delivery to ensure alignment throughout the engagement.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Project timelines vary based on scope and complexity. A typical MVP can be delivered in 8-12 weeks, while more comprehensive enterprise solutions may take 4-6 months. We provide detailed project roadmaps during the discovery phase and maintain transparency through regular progress updates.",
  },
  {
    question: "How do you ensure the security of our intellectual property?",
    answer:
      "We implement comprehensive IP protection measures including strict NDAs, secure development environments with access controls, encrypted communication channels, and compliance with international data protection standards. All team members undergo security training and background verification.",
  },
  {
    question: "Can you scale the team based on project requirements?",
    answer:
      "Absolutely. Our partnership model is designed for flexibility. We can scale your dedicated team up or down based on project phases, seasonal demands, or evolving requirements. This ensures you always have the right resources without the overhead of permanent hiring.",
  },
];

export const BIHAR_CASE_STUDY: CaseStudy = {
  id: "bihar-election",
  slug: "bihar-election",
  title: "Automating Vote Counting for Bihar State Election Commission",
  client: "Bihar State Election Commission",
  clientLogo: "/images/clients/eci-logo.png",
  summary:
    "The Bihar State Election Commission sought to enhance transparency in India's democracy by automating the counting process during elections. The aim was to prevent human errors and ensure a transparent, efficient counting procedure.",
  challenge:
    "While the traditional vote counting process has been used in India for many years, it is not without its challenges. It is prone to human errors, such as miscounting or misinterpreting ballots, which can lead to incorrect results. Moreover, the process can be time-consuming, particularly in elections with a large number of candidates or high voter turnout. The Bihar State Election Commission needed a system that could automate this process with near-perfect accuracy while maintaining complete transparency and auditability.",
  solution:
    "Bipolar Factory developed an end-to-end AI-powered solution using a cascading AI pipeline that could scan EVMs (Electronic Voting Machines), extract data points, and publish results in real-time. The system was trained on a massive dataset and achieved 100% accuracy in automated vote counting.",
  solutionPillars: [
    {
      title: "Computer Vision Pipeline",
      description:
        "Advanced image recognition system trained on 650,000+ data points to accurately read and interpret EVM displays with 100% accuracy.",
    },
    {
      title: "Real-time Data Processing",
      description:
        "High-performance data pipeline capable of processing and publishing results with less than 7 seconds latency from scan to publication.",
    },
    {
      title: "Transparent Audit Trail",
      description:
        "Complete digital audit trail with 70,000+ datapoints collected, ensuring full transparency and verifiability of every counted vote.",
    },
  ],
  imageSrc: "/images/case-studies/bihar-election.jpg",
  metrics: [
    { value: 650000, label: "Training Dataset", suffix: "+" },
    { value: 60000, label: "Images Annotated", suffix: "+" },
    { value: 80, label: "Hours Model Training", suffix: "+" },
    { value: 4620, label: "EVMs Scanned", suffix: "" },
    { value: 70000, label: "Datapoints Collected", suffix: "+" },
    { value: 7, label: "Latency to Publish Results", prefix: "<", suffix: "s" },
  ],
  tags: ["AI/ML", "Computer Vision", "Government", "Election Technology"],
};

export const COMPANY_INFO: CompanyInfo = {
  name: "bipolarfactory",
  legalName: "Bipolar Factory Private Limited",
  address: [
    "Bipolar Factory Private Limited,",
    "2/118, First Floor, Nehru Nagar,",
    "Koundampalayam Road,",
    "Edayarpalayam,",
    "Coimbatore, Tamil Nadu,",
    "641025",
  ],
  phone: "+91 422 256 8369",
  email: "hello@bipolarfactory.com",
  socialLinks: {
    facebook: "https://www.facebook.com/bipolarfactory",
    twitter: "https://twitter.com/bipaboratory",
    linkedin: "https://www.linkedin.com/company/bipolar-factory/",
  },
  officeHours: "Mon - Fri, 9:00 AM - 6:00 PM IST",
};

export const VALUES: Value[] = [
  {
    title: "Innovation First",
    description:
      "We relentlessly pursue cutting-edge solutions, embracing emerging technologies to create products that push boundaries and redefine what's possible.",
    icon: "Rocket",
  },
  {
    title: "Human-Centered",
    description:
      "Every line of code we write serves people. We design with empathy, build with purpose, and measure success by the human impact we create.",
    icon: "Heart",
  },
  {
    title: "Radical Transparency",
    description:
      "Open communication, honest feedback, and transparent processes form the foundation of how we work with clients and within our team.",
    icon: "Eye",
  },
  {
    title: "Relentless Quality",
    description:
      "We hold ourselves to the highest standards of craftsmanship. Every product we deliver reflects our commitment to excellence and attention to detail.",
    icon: "Diamond",
  },
  {
    title: "Collaborative Growth",
    description:
      "We grow together. Humility and continuous learning shape our approach, creating a culture that nurtures both individual and collective success.",
    icon: "Sprout",
  },
  {
    title: "Fearless Exploration",
    description:
      "We treat seemingly insurmountable challenges as opportunities waiting for the right ideas. Our journey began with that fearless spirit, and it drives us still.",
    icon: "Compass",
  },
];

export const MISSION_STATEMENT =
  "We are Bipolar Factory, a dynamic force in the world of innovation, established in 2020. We are not just a company; we are a collective of dreamers, thinkers, and doers. Our journey began with the recognition that seemingly insurmountable challenges are, in fact, opportunities waiting for the right ideas. We are the catalyst for those ideas and transform them into products that not only solve problems, but rewrite the very essence of everyday living.";

export const ABOUT_TEXT =
  "Our team, a vibrant mix of talents, is united by a set of core values that guide everything we do. Fueled by a passion for learning and innovation, humility, and continuous learning shape our approach, with intrinsic improvement as the engine that propels us forward. We believe in mutual success, we're bold in exploring, and invested in integrity, creating a work culture that nurtures both individual and collective success.";

export const INDUSTRIES = [
  "Retail",
  "Manufacturing",
  "Civil Aviation",
  "Road Safety",
  "Entertainment",
  "Waste Management",
];

export const TECH_STACK = {
  "Frontend": ["React", "Next.js", "React Native", "Flutter", "TypeScript"],
  "Backend": ["Node.js", "Python", "Go", "Java", "Rust"],
  "AI/ML": ["TensorFlow", "PyTorch", "OpenCV", "Hugging Face", "ONNX"],
  "Cloud": ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"],
  "Databases": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "DynamoDB"],
  "DevOps": ["GitHub Actions", "Jenkins", "Terraform", "Prometheus", "Grafana"],
};
