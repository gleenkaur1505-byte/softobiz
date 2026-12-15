const bcrypt = require("bcryptjs");
const User = require("../models/User");
const HomepageContent = require("../models/HomepageContent");
const ClientLogo = require("../models/ClientLogo");
const CaseStudy = require("../models/CaseStudy");
const Testimonial = require("../models/Testimonial");
const Service = require("../models/Service");
const Industry = require("../models/Industry");
const Faq = require("../models/Faq");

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
        link: "#services",
        hasDropdown: true,
        columns: [
          {
            heading: "AI",
            items: [
              { label: "Enterprise AI", link: "#services" },
              { label: "Agentic AI", link: "#services" },
              { label: "Scaled GenAI & AI Platforms", link: "#services" }
            ]
          },
          {
            heading: "Data and Analytics",
            items: [
              { label: "Modern Data Platforms", link: "#services" },
              { label: "Business Intelligence", link: "#services" },
              { label: "Data Governance", link: "#services" }
            ]
          },
          {
            heading: "Cloud",
            items: [
              { label: "Cloud & Platform Engineering", link: "#services" },
              { label: "Platform Modernisation", link: "#services" },
              { label: "FinOps & Reliability", link: "#services" }
            ]
          },
          {
            heading: "GCC",
            items: [
              { label: "Global Capability Centres", link: "#services" },
              { label: "Dedicated Engineering Teams", link: "#services" },
              { label: "Set Up a GCC in 90 Days", link: "/contact-us" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Explore all services", link: "#services" },
          { label: "How we deliver", link: "#why-softobiz" },
          { label: "Client stories", link: "#case-studies" }
        ]
      },
      {
        label: "Industries",
        link: "#industries",
        hasDropdown: true,
        columns: [
          {
            heading: "Core Industries",
            items: [
              { label: "Quick-service restaurants", link: "#industries" },
              { label: "Retail & E-Commerce", link: "#industries" },
              { label: "Healthcare", link: "#industries" },
              { label: "Automotive", link: "#industries" }
            ]
          },
          {
            heading: "Enterprise Verticals",
            items: [
              { label: "Technology & SaaS", link: "#industries" },
              { label: "Media & Marketing", link: "#industries" },
              { label: "Banking & Financial Services", link: "#industries" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Explore all industries", link: "#industries" },
          { label: "Client stories", link: "#case-studies" }
        ]
      },
      {
        label: "Solutions",
        link: "#why-ai-first",
        hasDropdown: true,
        columns: [
          {
            heading: "Greenlight",
            items: [
              { label: "Applied Engineering", link: "#why-ai-first" },
              { label: "Intelligent Enterprise", link: "#why-ai-first" },
              { label: "Agentic Operations", link: "#why-ai-first" }
            ]
          },
          {
            heading: "Packaged Offers",
            items: [
              { label: "AI Readiness Assessment", link: "/contact-us" },
              { label: "GenAI Prototype in 30 Days", link: "/contact-us" },
              { label: "Set Up a GCC in 90 Days", link: "/contact-us" }
            ]
          }
        ],
        bottomLinks: [
          { label: "The Greenlight model", link: "#why-ai-first" },
          { label: "Client stories", link: "#case-studies" }
        ]
      },
      { label: "Stories", link: "#case-studies", hasDropdown: false, columns: [], bottomLinks: [] },
      { label: "Insights", link: "#faq", hasDropdown: false, columns: [], bottomLinks: [] },
      {
        label: "Company",
        link: "#why-softobiz",
        hasDropdown: true,
        columns: [
          {
            heading: "Softobiz",
            items: [
              { label: "Why Softobiz", link: "#why-softobiz" },
              { label: "Client Outcomes", link: "#case-studies" },
              { label: "Contact Us", link: "/contact-us" }
            ]
          }
        ],
        bottomLinks: [
          { label: "Talk to an Expert", link: "/contact-us" }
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
        link: "/contact-us",
        image: "/uploads/seed/greenlight-1.svg"
      },
      {
        eyebrow: "ADOPT ENTERPRISE AI",
        title: "Intelligent Enterprise",
        description:
          "Bring governed AI into your existing systems, teams and workflows.",
        buttonText: "Learn more",
        link: "/contact-us",
        image: "/uploads/seed/greenlight-2.svg"
      },
      {
        eyebrow: "RUN AGENTIC OPERATIONS",
        title: "Agentic Operations",
        description:
          "Connect business workflows with AI agents, keeping people in control.",
        buttonText: "Learn more",
        link: "/contact-us",
        image: "/uploads/seed/greenlight-3.svg"
      }
    ],
    scorecard: {
      kicker: "AGENT READINESS SCORECARD",
      title: "Find your AI readiness gaps.",
      description:
        "Ten questions across five dimensions to identify gaps in your setup. No form or email required.",
      linkText: "Take the readiness scorecard",
      linkUrl: "/contact-us"
    }
  },
  clientOutcomesSection: {
    eyebrow: "CLIENT OUTCOMES",
    heading: "Engineering measured in business outcomes.",
    description:
      "From auction platforms to healthcare and digital operations, see what our engineering delivers.",
    buttonText: "View all case studies",
    buttonLink: "#case-studies"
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
    hubLinkUrl: "/contact-us"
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
        linkUrl: "/contact-us"
      },
      {
        number: "02",
        title: "A stronger starting point",
        description:
          "We bring reusable foundations for ingestion, entitlements, observability and governance, then build around your requirements.",
        linkText: "Explore Applied Engineering",
        linkUrl: "#why-ai-first"
      },
      {
        number: "03",
        title: "Continuity as you grow",
        description:
          "Dedicated teams retain the context behind your systems. You keep the roadmap, the priorities and the IP.",
        linkText: "Our capability centre model",
        linkUrl: "#services"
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
          { label: "Artificial Intelligence", url: "#services" },
          { label: "Data & Analytics", url: "#services" },
          { label: "Cloud & Platform Engineering", url: "#services" },
          { label: "Global Capability Centres & Talent", url: "#services" },
          { label: "AI Transformation", url: "#services" },
          { label: "Digital Transformation", url: "#services" },
          { label: "GCC Setup & Services", url: "#services" }
        ]
      },
      {
        heading: "ARTIFICIAL INTELLIGENCE",
        links: [
          { label: "AI Strategy & Consulting", url: "#services" },
          { label: "Agentic AI", url: "#services" },
          { label: "Scaled GenAI & AI Platforms", url: "#services" },
          { label: "Applied AI Solutions", url: "#services" },
          { label: "AI Managed Services", url: "#services" },
          { label: "Computer Vision", url: "#services" }
        ]
      },
      {
        heading: "SOLUTIONS",
        links: [
          { label: "Greenlight", url: "#why-ai-first" },
          { label: "Applied Engineering", url: "#why-ai-first" },
          { label: "Intelligent Enterprise", url: "#why-ai-first" },
          { label: "Agentic Operations", url: "#why-ai-first" },
          { label: "Solutions Catalog", url: "#why-ai-first" },
          { label: "RPA Pilot in 6 Weeks", url: "/contact-us" }
        ]
      },
      {
        heading: "COMPANY",
        links: [
          { label: "About Us", url: "#why-softobiz" },
          { label: "Partners", url: "#case-studies" },
          { label: "Careers", url: "/contact-us" },
          { label: "Stories", url: "#case-studies" },
          { label: "Insights", url: "#faq" },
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
      { label: "Privacy Policy", url: "#footer" },
      { label: "Terms of Use", url: "#footer" },
      { label: "Cookie Preferences", url: "#footer" },
      { label: "Refund Policy", url: "#footer" },
      { label: "Modern Slavery Policy", url: "#footer" }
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
    link: "/contact-us",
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
  }

  if ((await ClientLogo.countDocuments()) === 0) {
    await ClientLogo.insertMany(defaultClientLogos);
  }

  if ((await CaseStudy.countDocuments()) === 0) {
    await CaseStudy.insertMany(defaultCaseStudies);
  }

  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(defaultTestimonials);
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(defaultServices);
  }

  if ((await Industry.countDocuments()) === 0) {
    await Industry.insertMany(defaultIndustries);
  }

  if ((await Faq.countDocuments()) === 0) {
    await Faq.insertMany(defaultFaqs);
  }
};

module.exports = {
  ensureSeeded,
  defaultHomepageData
};
