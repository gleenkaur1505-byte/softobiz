const bcrypt = require("bcryptjs");
const User = require("../models/User");
const HomepageContent = require("../models/HomepageContent");
const ClientLogo = require("../models/ClientLogo");
const CaseStudy = require("../models/CaseStudy");
const Testimonial = require("../models/Testimonial");
const Service = require("../models/Service");
const Industry = require("../models/Industry");
const Faq = require("../models/Faq");
const Blog = require("../models/Blog");
const Job = require("../models/Job");
const Category = require("../models/Category");

const defaultHomepageData = {
  key: "main",
  header: {
    logoUrl: "",
    logoText: "Softobiz",
    ctaText: "Talk to an Expert",
    ctaLink: "/contact-us",
    navItems: [
      {
        label: "Services",
        link: "/all-services",
        hasDropdown: true,
        columns: [
          {
            heading: "AI",
            subtitle: "Strategy, build and operations.",
            link: "/enterprise-ai-services",
            items: [
              { label: "AI Strategy & Consulting", subtitle: "Priorities and roadmap", link: "/ai-strategy-and-consulting" },
              { label: "Agentic AI", subtitle: "Agents with human oversight", link: "/agentic-ai" },
              { label: "Scaled GenAI & AI Platforms", subtitle: "Reusable AI foundations", link: "/scaled-genai-and-ai-platforms" },
              { label: "Applied AI Solutions", subtitle: "AI for business workflows", link: "/generative-ai-solutions" },
              { label: "AI Managed Services", subtitle: "Production support and monitoring", link: "/ai-managed-services" },
              { label: "AI Upskilling & Training", subtitle: "Practical skills for your teams", link: "/ai-upskilling-and-training" }
            ]
          },
          {
            heading: "Data and Analytics",
            subtitle: "Trusted data. Better decisions.",
            link: "/data-and-analytics",
            items: [
              { label: "Data & Cloud Transformation", subtitle: "Modernise your data estate", link: "/data-and-cloud-transformation" },
              { label: "Data & Analytics Services", subtitle: "Analytics for better decisions", link: "/data-and-analytics-services" },
              { label: "Infrastructure & Platforms", subtitle: "Governed data platforms", link: "/infrastructure-and-platforms" },
              { label: "BI & Visualization", subtitle: "Clear reporting and dashboards", link: "/bi-and-visualization" }
            ]
          },
          {
            heading: "Cloud",
            subtitle: "Modern platforms, built to run.",
            link: "/service-cloud",
            items: [
              { label: "Application Modernisation", subtitle: "Upgrade legacy applications", link: "/application-modernisation" },
              { label: "Cloud Optimisation", subtitle: "Control cloud costs", link: "/cloud-optimization" },
              { label: "IT Strategy & Enterprise Architecture", subtitle: "Architecture and roadmap", link: "/it-strategy-and-enterprise-architecture" },
              { label: "DevSecOps", subtitle: "Secure software delivery", link: "/devsecops" }
            ]
          },
          {
            heading: "GCC",
            subtitle: "Dedicated teams. Your roadmap.",
            link: "/service-gcc",
            items: [
              { label: "Explore GCC", subtitle: "Compare our engagement options", link: "/service-gcc" },
              { label: "Dedicated delivery pod", subtitle: "One dedicated squad", link: "/dedicated-delivery-pod" },
              { label: "Multi-team capability centre", subtitle: "Multiple squads, shared foundations", link: "/multi-team-capability-centre" },
              { label: "Full offshore function", subtitle: "Your managed engineering function", link: "/full-offshore-function" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Explore all services", link: "/all-services" },
          { label: "How we deliver", link: "/how-we-deliver" },
          { label: "Client stories", link: "/stories" },
          { label: "Our partners", link: "/partners" }
        ]
      },
      {
        label: "Industries",
        link: "/industries",
        hasDropdown: true,
        columns: [
          {
            heading: "Core Industries",
            subtitle: "Domain-grounded software delivery.",
            link: "/industries",
            items: [
              { label: "Quick-service restaurants", subtitle: "Drive-through and restaurant data", link: "/qsr" },
              { label: "Retail & E-Commerce", subtitle: "Search, forecasting, marketplaces", link: "/retail-and-e-commerce" },
              { label: "Healthcare", subtitle: "Care platforms and document AI", link: "/healthcare" },
              { label: "Automotive", subtitle: "Valuations, auctions, fleet visibility", link: "/automotive" }
            ]
          },
          {
            heading: "Enterprise Verticals",
            subtitle: "Built for governed scale.",
            link: "/industries",
            items: [
              { label: "Technology & SaaS", subtitle: "Product engineering and AI features", link: "/technology-and-saas" },
              { label: "Media & Marketing", subtitle: "Content platforms and audience analytics", link: "/media-and-marketing" },
              { label: "Banking & Financial Services", subtitle: "Fraud, governed AI and core modernisation", link: "/banking-and-financial-services" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Explore all industries", link: "/industries" },
          { label: "Client stories", link: "/stories" }
        ]
      },
      {
        label: "Solutions",
        link: "/ai-greenlight",
        hasDropdown: true,
        columns: [
          {
            heading: "Greenlight",
            subtitle: "AI velocity, human sign-off.",
            link: "/ai-greenlight",
            items: [
              { label: "Applied Engineering", subtitle: "AI across the software lifecycle", link: "/greenlight-engineer" },
              { label: "Intelligent Enterprise", subtitle: "Governed AI across the business", link: "/greenlight-enterprise" },
              { label: "Agentic Operations", subtitle: "Run the back office with agents", link: "/greenlight-operations" }
            ]
          },
          {
            heading: "Solutions Catalog",
            subtitle: "Filter by capability, industry, and partner.",
            link: "/solutions-catalog",
            items: [
              { label: "Browse all solutions", subtitle: "Filter the full catalogue", link: "/solutions-catalog" }
            ]
          },
          {
            heading: "Packaged Offers",
            subtitle: "Scoped, time-boxed engagements.",
            link: "/solutions-catalog",
            items: [
              { label: "AI Readiness Assessment", subtitle: "Assess priorities, data and readiness", link: "/ai-readiness-assessment" },
              { label: "GenAI Prototype in 30 Days", subtitle: "Test a priority use case", link: "/genai-prototype-in-30-days" },
              { label: "Set Up a GCC in 90 Days", subtitle: "Plan and establish a dedicated team", link: "/set-up-a-gcc-in-90-days" }
            ]
          },
          {
            heading: "Partners",
            subtitle: "Cloud, data and automation expertise.",
            link: "/partners",
            items: [
              { label: "Microsoft · AWS · Google Cloud", subtitle: "Cloud engineering expertise", link: "/partners" },
              { label: "Databricks · Salesforce · UiPath", subtitle: "Data, CRM, and automation platforms", link: "/partners" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Explore all solutions", link: "/solutions-catalog" },
          { label: "The Greenlight model", link: "/ai-greenlight" },
          { label: "Client stories", link: "/stories" }
        ]
      },
      { label: "Stories", link: "/stories", hasDropdown: false, columns: [], bottomLinks: [] },
      { label: "Insights", link: "/insights", hasDropdown: false, columns: [], bottomLinks: [] },
      {
        label: "Company",
        link: "/about-us",
        hasDropdown: true,
        columns: [
          {
            heading: "Softobiz",
            subtitle: "Engineering that works. Partnership that lasts.",
            link: "/about-us",
            items: [
              { label: "About Us", subtitle: "AI and digital engineering in production", link: "/about-us" },
              { label: "Partners", subtitle: "Cloud, data, and automation platforms", link: "/partners" },
              { label: "Careers", subtitle: "Craft with ownership, at scale", link: "/careers" }
            ]
          }
        ],
        bottomLinks: [
          { label: "About Softobiz", link: "/about-us" },
          { label: "Careers", link: "/careers" }
        ]
      }
    ]
  },
  hero: {
    eyebrow: "AI-LED. HUMAN-VERIFIED.",
    headingWhite: "Build software faster with AI.",
    headingAccent: "Deploy with confidence.",
    description:
      "Greenlight combines AI-led software engineering with independent verification and human approval—helping teams move faster while maintaining quality, security and control.",
    primaryButtonText: "Explore Greenlight",
    primaryButtonLink: "#why-ai-first",
    secondaryButtonText: "Talk to our engineers",
    secondaryButtonLink: "/contact-us",
    heroImage: ""
  },
  trustedBy: {
    eyebrow: "TRUSTED BY"
  },
  greenlight: {
    eyebrow: "GREENLIGHT",
    heading: "AI velocity. Human greenlight.",
    description:
      "Build software, bring AI into your enterprise and coordinate live operations with Greenlight. Move faster with independent verification and human control.",
    backgroundImage: "/uploads/seed/greenlight-bg.svg",
    cards: [
      {
        eyebrow: "BUILD SOFTWARE",
        title: "Applied Engineering",
        description:
          "AI-led software delivery, independently checked and approved by your engineers.",
        buttonText: "Learn more",
        link: "/greenlight-engineer",
        image: "/uploads/seed/greenlight-1.svg"
      },
      {
        eyebrow: "ADOPT ENTERPRISE AI",
        title: "Intelligent Enterprise",
        description:
          "Bring governed AI into your existing systems, teams and workflows.",
        buttonText: "Learn more",
        link: "/greenlight-enterprise",
        image: "/uploads/seed/greenlight-2.svg"
      },
      {
        eyebrow: "RUN AGENTIC OPERATIONS",
        title: "Agentic Operations",
        description:
          "Connect business workflows with AI agents, keeping people in control.",
        buttonText: "Learn more",
        link: "/greenlight-operations",
        image: "/uploads/seed/greenlight-3.svg"
      }
    ],
    scorecard: {
      kicker: "AGENT READINESS SCORECARD",
      title: "Find your AI readiness gaps.",
      description:
        "Ten questions across five dimensions to identify gaps in your setup. No form or email required.",
      linkText: "Take the readiness scorecard",
      linkUrl: "/insights/agentic-ai-readiness-scorecard"
    }
  },
  clientOutcomesSection: {
    eyebrow: "CLIENT OUTCOMES",
    heading: "Engineering measured in business outcomes.",
    description:
      "From auction platforms to healthcare and digital operations, see what our engineering delivers.",
    buttonText: "View all case studies",
    buttonLink: "/stories"
  },
  testimonialsSection: {
    heading: "In their words."
  },
  servicesSection: {
    eyebrow: "WHAT WE ENGINEER",
    heading:
      "Enterprise AI, data and analytics, cloud and platform engineering, and the global capability centre model.",
    description:
      "Start with the capability you need. We connect the foundations and dedicated teams as your programme grows."
  },
  industriesSection: {
    eyebrow: "INDUSTRIES WE SERVE",
    heading: "Built around your operating reality.",
    description:
      "We bring domain knowledge to the decisions that shape your software.",
    hubKicker: "More industries",
    hubText:
      "Explore media and financial services, plus delivered work in property, public sector and logistics.",
    hubLinkText: "All industries",
    hubLinkUrl: "/industries"
  },
  whySoftobiz: {
    eyebrow: "WHY SOFTOBIZ",
    heading: "Engineers close to your business.",
    description:
      "Direct access, reusable foundations and a team that stays with the work.",
    blocks: [
      {
        number: "01",
        title: "Direct engineering access",
        description:
          "Work directly with the people shaping and building your platform. Resolve technical decisions together.",
        linkText: "Our delivery approach",
        linkUrl: "/how-we-deliver"
      },
      {
        number: "02",
        title: "A stronger starting point",
        description:
          "We bring reusable foundations for ingestion, entitlements, observability and governance, then build around your requirements.",
        linkText: "Explore Applied Engineering",
        linkUrl: "/greenlight-engineer"
      },
      {
        number: "03",
        title: "Continuity as you grow",
        description:
          "Dedicated teams retain the context behind your systems. You keep the roadmap, the priorities and the IP.",
        linkText: "Our capability centre model",
        linkUrl: "/service-gcc"
      }
    ]
  },
  faqSection: {
    eyebrow: "QUESTIONS, ANSWERED",
    heading: "What enterprise leaders ask us first.",
    description: "Straight answers, before the first call.",
    linkText: "Ask something else",
    linkUrl: "/contact-us"
  },
  contactCta: {
    heading: "Start with your first Greenlight use case.",
    description:
      "Bring us a software delivery, enterprise AI or operations challenge. We will help you define a practical first use case and the checks needed to move it forward.",
    buttonText: "Discuss your first Greenlight use case",
    buttonLink: "/contact-us"
  },
  footer: {
    logoUrl: "",
    tagline: "Engineering that works. Partnership that lasts.",
    ctaText: "Talk to an Expert",
    ctaLink: "/contact-us",
    socialLinks: [
      { platform: "LinkedIn", url: "https://linkedin.com" },
      { platform: "X", url: "https://x.com" },
      { platform: "Facebook", url: "https://facebook.com" },
      { platform: "Instagram", url: "https://instagram.com" }
    ],
    columns: [
      {
        heading: "SERVICES",
        links: [
          { label: "Artificial Intelligence", url: "/enterprise-ai-services" },
          { label: "Data & Analytics", url: "/data-and-analytics" },
          { label: "Cloud & Platform Engineering", url: "/service-cloud" },
          { label: "Global Capability Centres & Talent", url: "/service-gcc" },
          { label: "AI Transformation", url: "/ai-transformation" },
          { label: "Digital Transformation", url: "/digital-transformation" },
          { label: "GCC Setup & Services", url: "/global-capability-centres" }
        ]
      },
      {
        heading: "ARTIFICIAL INTELLIGENCE",
        links: [
          { label: "AI Strategy & Consulting", url: "/ai-strategy-and-consulting" },
          { label: "Agentic AI", url: "/agentic-ai" },
          { label: "Scaled GenAI & AI Platforms", url: "/scaled-genai-and-ai-platforms" },
          { label: "Applied AI Solutions", url: "/generative-ai-solutions" },
          { label: "AI Managed Services", url: "/ai-managed-services" },
          { label: "Computer Vision", url: "/computer-vision" }
        ]
      },
      {
        heading: "SOLUTIONS",
        links: [
          { label: "Greenlight", url: "/ai-greenlight" },
          { label: "Applied Engineering", url: "/greenlight-engineer" },
          { label: "Intelligent Enterprise", url: "/greenlight-enterprise" },
          { label: "Agentic Operations", url: "/greenlight-operations" },
          { label: "Solutions Catalog", url: "/solutions-catalog" },
          { label: "RPA Pilot in 6 Weeks", url: "/rpa-pilot-in-6-weeks" }
        ]
      },
      {
        heading: "COMPANY",
        links: [
          { label: "About Us", url: "/about-us" },
          { label: "Partners", url: "/partners" },
          { label: "Careers", url: "/careers" },
          { label: "Stories", url: "/stories" },
          { label: "Insights", url: "/insights" },
          { label: "Contact Us", url: "/contact-us" }
        ]
      }
    ],
    offices: [
      {
        city: "Sydney",
        addressLine1: "Kellyville, NSW 2155",
        addressLine2: "Sydney, Australia"
      },
      {
        city: "Mohali",
        addressLine1: "IT C6, Sebiz Square, Sector 67",
        addressLine2: "Sahibzada Ajit Singh Nagar, Punjab 160062"
      },
      {
        city: "Hyderabad",
        addressLine1: "Aurobindo Galaxy, Knowledge City",
        addressLine2: "opp. IKEA, HITEC City, Hyderabad 500081"
      },
      {
        city: "Kochi",
        addressLine1: "Prestige Cyber Green 1, Block A",
        addressLine2: "Smart City, Kochi 682042"
      },
      {
        city: "Los Angeles",
        addressLine1: "1042 S Dunsmuir Ave",
        addressLine2: "Los Angeles, CA 90019, United States"
      }
    ],
    legalLinks: [
      { label: "Privacy Policy", url: "/privacy-policy" },
      { label: "Terms of Use", url: "/terms-of-use" },
      { label: "Cookie Preferences", url: "/cookie-preferences" },
      { label: "Refund Policy", url: "/refund-policy" },
      { label: "Modern Slavery Policy", url: "/modern-slavery-policy" }
    ],
    copyrightText:
      "© 2026 Softobiz Technologies. Australia · United States · Middle East · India."
  }
};

const defaultClientLogos = [
  "Blackwoods",
  "Hungry Jack's",
  "Wesfarmers",
  "Guzman y Gomez",
  "Pickles",
  "Sydney Markets",
  "Hyundai",
  "CM3",
  "Bullivants",
  "FMG",
  "Oroton",
  "Datium Insights",
  "Life Fitness",
  "AMAX",
  "Securitas",
  "Dematic",
  "Kochava",
  "Rogers Insurance",
  "ClientPoint",
  "DBC Australia",
  "Cashel Family Office",
  "Track it",
  "FirstPath",
  "Cybo Net"
].map((name, idx) => ({
  name,
  logoUrl: "",
  websiteUrl: "#",
  displayOrder: idx + 1,
  isActive: true
}));

const defaultCaseStudies = [
  {
    title: "Built for peak bidding.",
    slug: "pickles-auctions-growth-and-engagement",
    clientName: "PICKLES",
    industry: "Automotive Auctions",
    categoryTag: "AUTOMOTIVE AUCTIONS",
    metricValue: "300%",
    metricLabel: "increase in conversions",
    shortDescription:
      "We modernised the auction platform and automated workflows. The Softobiz case study reports 300% more conversions, 30% higher operational efficiency and 40% faster auction turnaround, with stability through peak demand.",
    image: "/uploads/seed/case-1.svg",
    link: "/stories/pickles-auctions-growth-and-engagement",
    isFeatured: true,
    isPublished: true,
    displayOrder: 1
  },
  {
    title: "A new care platform. Uninterrupted service.",
    slug: "eden-health-telehealth-migration",
    clientName: "EDEN HEALTH",
    industry: "Cloud & Data",
    categoryTag: "CLOUD & DATA",
    metricValue: "600K+",
    metricLabel: "records migrated",
    shortDescription:
      "We built HealthOS and migrated patient and treatment records in two coordinated phases, with no reported patient-facing downtime.",
    image: "/uploads/seed/case-2.svg",
    link: "/stories/eden-health-telehealth-migration",
    isFeatured: true,
    isPublished: true,
    displayOrder: 2
  },
  {
    title: "An embedded engineering function.",
    slug: "hungry-jacks-scaling-digital-operations",
    clientName: "HUNGRY JACK'S",
    industry: "Global Capability Centre",
    categoryTag: "GLOBAL CAPABILITY CENTRE",
    metricValue: "One team",
    metricLabel: "across four programmes",
    shortDescription:
      "AI ordering, loyalty, data and quality engineering, delivered together as an extension of the client's team.",
    image: "/uploads/seed/case-3.svg",
    link: "/stories/hungry-jacks-scaling-digital-operations",
    isFeatured: true,
    isPublished: true,
    displayOrder: 3
  }
];

const defaultTestimonials = [
  {
    name: "Casey Zeman",
    designation: "Founder",
    company: "EasyWebinar",
    message:
      "Softobiz is a company that can take any vision of mine and make it into reality.",
    image: "/uploads/seed/testimonial-1.svg",
    videoUrl: "",
    rating: 5,
    isFeatured: true,
    isActive: true,
    displayOrder: 1
  },
  {
    name: "Andy Jedynak",
    designation: "President and CEO",
    company: "ClientPoint",
    message:
      "Softobiz, literally, not only leads but they drive success in our tech partner integration function.",
    image: "/uploads/seed/testimonial-2.svg",
    videoUrl: "",
    rating: 5,
    isFeatured: true,
    isActive: true,
    displayOrder: 2
  },
  {
    name: "Chris Green",
    designation: "CEO",
    company: "Hungry Jack's",
    message:
      "We've got more done in the last 12 months than in the last 3 or 4 years.",
    image: "/uploads/seed/testimonial-3.svg",
    videoUrl: "",
    rating: 5,
    isFeatured: true,
    isActive: true,
    displayOrder: 3
  }
];

const defaultServices = [
  {
    title: "Enterprise AI",
    slug: "enterprise-ai",
    numberLabel: "01",
    shortDescription:
      "We turn AI use cases into governed systems your teams can use in production.",
    description:
      "We turn AI use cases into governed systems your teams can use in production.",
    icon: "Cpu",
    image: "/uploads/seed/service-1.svg",
    link: "/enterprise-ai-services",
    category: "AI",
    isFeatured: true,
    isActive: true,
    displayOrder: 1
  },
  {
    title: "Data and Analytics",
    slug: "data-and-analytics",
    numberLabel: "02",
    shortDescription:
      "We connect trusted data, business intelligence and analytics for better decisions.",
    description:
      "We connect trusted data, business intelligence and analytics for better decisions.",
    icon: "BarChart3",
    image: "/uploads/seed/service-2.svg",
    link: "/data-and-analytics",
    category: "Data",
    isFeatured: true,
    isActive: true,
    displayOrder: 2
  },
  {
    title: "Cloud and Platform Engineering",
    slug: "cloud-and-platform-engineering",
    numberLabel: "03",
    shortDescription:
      "We modernise your platforms and manage reliability, delivery and cloud cost.",
    description:
      "We modernise your platforms and manage reliability, delivery and cloud cost.",
    icon: "Cloud",
    image: "/uploads/seed/service-3.svg",
    link: "/service-cloud",
    category: "Cloud",
    isFeatured: true,
    isActive: true,
    displayOrder: 3
  },
  {
    title: "Global Capability Centre",
    slug: "global-capability-centre",
    numberLabel: "04",
    shortDescription:
      "We build and run your dedicated team. You keep the roadmap, priorities and IP.",
    description:
      "We build and run your dedicated team. You keep the roadmap, priorities and IP.",
    icon: "Globe2",
    image: "/uploads/seed/service-4.svg",
    link: "/service-gcc",
    category: "GCC",
    isFeatured: true,
    isActive: true,
    displayOrder: 4
  }
];

const defaultIndustries = [
  {
    title: "Quick service restaurants",
    slug: "quick-service-restaurants",
    numberLabel: "01",
    shortDescription: "Keep ordering and service moving at peak.",
    description: "Keep ordering and service moving at peak.",
    image: "/uploads/seed/industry-1.svg",
    link: "/qsr",
    isActive: true,
    displayOrder: 1
  },
  {
    title: "Retail and e-commerce",
    slug: "retail-and-e-commerce",
    numberLabel: "02",
    shortDescription: "Connect search, stock and the customer experience.",
    description: "Connect search, stock and the customer experience.",
    image: "/uploads/seed/industry-2.svg",
    link: "/retail-and-e-commerce",
    isActive: true,
    displayOrder: 2
  },
  {
    title: "Healthcare",
    slug: "healthcare",
    numberLabel: "03",
    shortDescription: "Modernise systems around continuity of care.",
    description: "Modernise systems around continuity of care.",
    image: "/uploads/seed/industry-3.svg",
    link: "/healthcare",
    isActive: true,
    displayOrder: 3
  },
  {
    title: "Automotive",
    slug: "automotive",
    numberLabel: "04",
    shortDescription: "Turn timely data into pricing and marketplace decisions.",
    description: "Turn timely data into pricing and marketplace decisions.",
    image: "/uploads/seed/industry-4.svg",
    link: "/automotive",
    isActive: true,
    displayOrder: 4
  },
  {
    title: "Technology and SaaS",
    slug: "technology-and-saas",
    numberLabel: "05",
    shortDescription: "Scale the platform behind your next stage of growth.",
    description: "Scale the platform behind your next stage of growth.",
    image: "/uploads/seed/industry-5.svg",
    link: "/technology-and-saas",
    isActive: true,
    displayOrder: 5
  }
];

const defaultFaqs = [
  {
    question: "What does 'AI-First' actually mean in delivery?",
    answer:
      "AI assists the lifecycle from requirements to release, while an independent verifier checks proposed work. Your team formally approves the specification, technical plan and release, with additional review sized to risk.",
    displayOrder: 1,
    isActive: true
  },
  {
    question: "Where do engagements usually start?",
    answer:
      "We start with your business goal and current setup. Together we assess the data, systems and delivery constraints, then scope a first initiative with clear acceptance criteria.",
    displayOrder: 2,
    isActive: true
  },
  {
    question: "How do you keep AI-generated code safe to ship?",
    answer:
      "Each change carries evidence, specifications, impact maps, tests and security scans, while an independent verifier checks the proposed work. Your team formally approves the specification, technical plan and release; additional checks scale with risk.",
    displayOrder: 3,
    isActive: true
  },
  {
    question: "Can you work with our internal teams and existing vendors?",
    answer:
      "That's the default. We operate as one connected team, your people, your vendors, our engineers, and we build your team's capability as we go, so the programme does not depend on us forever.",
    displayOrder: 4,
    isActive: true
  },
  {
    question: "Which industries do you know deeply?",
    answer:
      "Our seven industry pages cover quick service restaurants, retail and e-commerce, healthcare, automotive, technology and SaaS, media and marketing, and banking and financial services. We have also delivered adjacent work in property, public sector procurement and logistics.",
    displayOrder: 5,
    isActive: true
  }
];

const defaultBlogs = [
  {
    title: "Buy vs. Build for Enterprise AI: A Practical Decision Framework",
    slug: "buy-vs-build-ai",
    author: "Softobiz AI Architecture Group",
    category: "AI Transformation",
    shortDescription:
      "When off-the-shelf SaaS AI works, when it breaks down at integration boundaries, and how to decide where custom agentic systems pay back.",
    content:
      "Score each AI initiative across competitive differentiation, data permission complexity, system-of-record write-backs, accuracy SLA, and 24-month TCO.",
    isFeatured: true,
    isPublished: true,
    displayOrder: 1
  },
  {
    title: "How to Keep AI-Generated Code Safe to Ship in Enterprise Repos",
    slug: "ai-dlc-governance-in-production",
    author: "Greenlight Engineering Team",
    category: "Applied Engineering",
    shortDescription:
      "Why raw AI coding speed creates review bottlenecks—and how independent verification and human sign-off gates protect main.",
    content:
      "Require human approval at specification, technical blueprint, and production release—backed by automated twin checks in between.",
    isFeatured: true,
    isPublished: true,
    displayOrder: 2
  }
];

const defaultJobs = [
  {
    title: "Senior Full-Stack Engineer (MERN / TypeScript)",
    slug: "senior-full-stack-engineer-mern",
    department: "Product & Platform Engineering",
    location: "Hyderabad / Mohali (Hybrid)",
    jobType: "Full-time",
    experience: "4–7 years",
    description:
      "Build scalable cloud-native web applications, REST/GraphQL APIs, and modern React interfaces for global enterprise clients.",
    requirements: ["React", "Node.js", "MongoDB", "AWS or Azure"],
    isActive: true
  },
  {
    title: "Enterprise AI / Agentic Systems Architect",
    slug: "enterprise-ai-agentic-architect",
    department: "Artificial Intelligence",
    location: "Hyderabad / Remote India",
    jobType: "Full-time",
    experience: "6+ years",
    description:
      "Design governed GenAI platforms, retrieval pipelines, and multi-step agentic workflows integrated with enterprise systems of record.",
    requirements: ["Python", "LLMs & RAG", "Evaluation Suites", "Cloud Security"],
    isActive: true
  },
  {
    title: "Senior Data & Databricks Engineer",
    slug: "senior-data-databricks-engineer",
    department: "Data & Analytics",
    location: "Kochi / Hyderabad (Hybrid)",
    jobType: "Full-time",
    experience: "4–8 years",
    description:
      "Architect modern lakehouse pipelines, Unity Catalog governance, and real-time analytics platforms.",
    requirements: ["Databricks", "Spark / SQL", "Azure or AWS", "dbt"],
    isActive: true
  }
];

// Ensures the database has initial Softobiz content and a default admin if missing
const ensureSeeded = async () => {
  const existingAdmin = await User.findOne({ email: "admin@softobiz.com" });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Softobiz Admin",
      email: "admin@softobiz.com",
      password: hashedPassword,
      role: "admin"
    });
    console.log("Seeded default admin: admin@softobiz.com / Admin@123");
  }

  const existingHomepage = await HomepageContent.findOne({ key: "main" });
  if (!existingHomepage) {
    await HomepageContent.create(defaultHomepageData);
  } else if (existingHomepage.header?.navItems?.[0]?.link === "#services") {
    // Upgrade legacy single-page navigation links to the multi-page Softobiz architecture
    existingHomepage.header.navItems = defaultHomepageData.header.navItems;
    existingHomepage.footer.columns = defaultHomepageData.footer.columns;
    existingHomepage.footer.legalLinks = defaultHomepageData.footer.legalLinks;
    existingHomepage.greenlight.cards = defaultHomepageData.greenlight.cards;
    existingHomepage.greenlight.scorecard = defaultHomepageData.greenlight.scorecard;
    existingHomepage.clientOutcomesSection = defaultHomepageData.clientOutcomesSection;
    existingHomepage.industriesSection = defaultHomepageData.industriesSection;
    existingHomepage.whySoftobiz.blocks = defaultHomepageData.whySoftobiz.blocks;
    await existingHomepage.save();
    console.log("Upgraded homepage navigation and CTA links to multi-page routes");
  }

  if ((await ClientLogo.countDocuments()) === 0) {
    await ClientLogo.insertMany(defaultClientLogos);
  }

  if ((await CaseStudy.countDocuments()) === 0) {
    await CaseStudy.insertMany(defaultCaseStudies);
  } else {
    // Ensure default case study links point to their dedicated /stories/:slug pages
    for (const cs of defaultCaseStudies) {
      await CaseStudy.updateOne(
        { slug: cs.slug, link: "/contact-us" },
        { $set: { link: cs.link } }
      );
    }
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(defaultTestimonials);
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(defaultServices);
  } else {
    for (const srv of defaultServices) {
      await Service.updateOne(
        { slug: srv.slug, link: "/contact-us" },
        { $set: { link: srv.link } }
      );
    }
  }

  if ((await Industry.countDocuments()) === 0) {
    await Industry.insertMany(defaultIndustries);
  } else {
    for (const ind of defaultIndustries) {
      await Industry.updateOne(
        { slug: ind.slug, link: "/contact-us" },
        { $set: { link: ind.link } }
      );
    }
  }

  if ((await Faq.countDocuments()) === 0) {
    await Faq.insertMany(defaultFaqs);
  }

  if ((await Blog.countDocuments()) === 0) {
    await Blog.insertMany(defaultBlogs);
  }

  if ((await Job.countDocuments()) === 0) {
    await Job.insertMany(defaultJobs);
  }

  if ((await Category.countDocuments()) === 0) {
    const toSlug = (text = "") =>
      text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    const navItems = defaultHomepageData.header?.navItems || [];
    const usedSlugs = new Set();
    const uniqueSlug = (base) => {
      let s = toSlug(base) || "category";
      let i = 1;
      while (usedSlugs.has(s)) {
        s = `${toSlug(base)}-${i++}`;
      }
      usedSlugs.add(s);
      return s;
    };

    for (let pIdx = 0; pIdx < navItems.length; pIdx++) {
      const nav = navItems[pIdx];
      const parentName = (nav.label || "").trim();
      if (!parentName) continue;
      const parentSlug = uniqueSlug(
        (nav.link || "").replace(/^\/+/, "") || parentName
      );
      const parentDoc = await Category.create({
        name: parentName,
        slug: parentSlug,
        pageTitle: parentName,
        description: `Explore ${parentName} at Softobiz.`,
        level: "parent",
        parentId: null,
        order: pIdx,
        isActive: true
      });

      const columns = nav.hasDropdown ? nav.columns || [] : [];
      for (let cIdx = 0; cIdx < columns.length; cIdx++) {
        const col = columns[cIdx];
        const subName = (col.heading || col.title || "").trim() || `${parentName} Group ${cIdx + 1}`;
        const subSlug = uniqueSlug(
          (col.titleLink || "").replace(/^\/+/, "") || `${parentSlug}-${subName}`
        );
        const subDoc = await Category.create({
          name: subName,
          slug: subSlug,
          pageTitle: subName,
          description: col.subtitle || `Explore ${subName} under ${parentName}.`,
          level: "subcategory",
          parentId: parentDoc._id,
          order: cIdx,
          isActive: true
        });

        const items = col.items || [];
        for (let iIdx = 0; iIdx < items.length; iIdx++) {
          const item = items[iIdx];
          const itemName = (item.label || "").trim();
          if (!itemName) continue;
          const subSubSlug = uniqueSlug(
            (item.link || "").replace(/^\/+/, "") || `${subSlug}-${itemName}`
          );
          await Category.create({
            name: itemName,
            slug: subSubSlug,
            pageTitle: itemName,
            description: item.subtitle || `${itemName} — ${subName} at Softobiz.`,
            level: "sub-subcategory",
            parentId: subDoc._id,
            order: iIdx,
            isActive: true
          });
        }
      }
    }
  }
};

module.exports = {
  ensureSeeded,
  defaultHomepageData
};
