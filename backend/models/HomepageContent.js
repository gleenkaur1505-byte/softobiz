const mongoose = require("mongoose");

const homepageContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true
    },

    // Header & Navigation
    header: {
      logoUrl: { type: String, default: "" },
      logoText: { type: String, default: "softobiz" },
      ctaText: { type: String, default: "Talk to an Expert" },
      ctaLink: { type: String, default: "/contact-us" },
      navItems: [
        {
          label: { type: String, required: true },
          link: { type: String, default: "/" },
          hasDropdown: { type: Boolean, default: false },
          columns: [
            {
              heading: { type: String, default: "" },
              subtitle: { type: String, default: "" },
              link: { type: String, default: "" },
              items: [
                {
                  label: { type: String, default: "" },
                  subtitle: { type: String, default: "" },
                  link: { type: String, default: "/" }
                }
              ]
            }
          ],
          bottomLinks: [
            {
              label: { type: String, default: "" },
              link: { type: String, default: "/" }
            }
          ]
        }
      ]
    },

    // Hero Section
    hero: {
      eyebrow: { type: String, default: "AI-LED. HUMAN-VERIFIED." },
      headingWhite: { type: String, default: "Build software faster with AI." },
      headingAccent: { type: String, default: "Deploy with confidence." },
      description: {
        type: String,
        default:
          "Greenlight combines AI-led software engineering with independent verification and human approval—helping teams move faster while maintaining quality, security and control."
      },
      primaryButtonText: { type: String, default: "Explore Greenlight" },
      primaryButtonLink: { type: String, default: "#why-ai-first" },
      secondaryButtonText: { type: String, default: "Talk to our engineers" },
      secondaryButtonLink: { type: String, default: "/contact-us" },
      heroImage: { type: String, default: "" }
    },

    // Trusted By Header
    trustedBy: {
      eyebrow: { type: String, default: "TRUSTED BY" }
    },

    // Greenlight Section
    greenlight: {
      eyebrow: { type: String, default: "GREENLIGHT" },
      heading: { type: String, default: "AI velocity. Human greenlight." },
      headingAccent: { type: String, default: "" },
      description: {
        type: String,
        default:
          "Build software, bring AI into your enterprise and coordinate live operations with Greenlight. Move faster with independent verification and human control."
      },
      backgroundImage: { type: String, default: "" },
      cards: [
        {
          eyebrow: { type: String, default: "" },
          title: { type: String, default: "" },
          description: { type: String, default: "" },
          buttonText: { type: String, default: "Learn more" },
          link: { type: String, default: "/contact-us" },
          image: { type: String, default: "" }
        }
      ],
      scorecard: {
        kicker: { type: String, default: "AGENT READINESS SCORECARD" },
        title: { type: String, default: "Find your AI readiness gaps." },
        description: {
          type: String,
          default:
            "Ten questions across five dimensions to identify gaps in your setup. No form or email required."
        },
        linkText: { type: String, default: "Take the readiness scorecard" },
        linkUrl: { type: String, default: "/contact-us" }
      }
    },

    // Section Headers for Collection-Backed Sections
    clientOutcomesSection: {
      eyebrow: { type: String, default: "CLIENT OUTCOMES" },
      heading: { type: String, default: "Engineering measured in business outcomes." },
      description: {
        type: String,
        default:
          "From auction platforms to healthcare and digital operations, see what our engineering delivers."
      },
      buttonText: { type: String, default: "View all case studies" },
      buttonLink: { type: String, default: "#case-studies" }
    },

    testimonialsSection: {
      heading: { type: String, default: "In their words." }
    },

    servicesSection: {
      eyebrow: { type: String, default: "WHAT WE ENGINEER" },
      heading: {
        type: String,
        default:
          "Enterprise AI, data and analytics, cloud and platform engineering, and the global capability centre model."
      },
      description: {
        type: String,
        default:
          "Start with the capability you need. We connect the foundations and dedicated teams as your programme grows."
      }
    },

    industriesSection: {
      eyebrow: { type: String, default: "INDUSTRIES WE SERVE" },
      heading: { type: String, default: "Built around your operating reality." },
      description: {
        type: String,
        default: "We bring domain knowledge to the decisions that shape your software."
      },
      hubKicker: { type: String, default: "More industries" },
      hubText: {
        type: String,
        default:
          "Explore media and financial services, plus delivered work in property, public sector and logistics."
      },
      hubLinkText: { type: String, default: "All industries" },
      hubLinkUrl: { type: String, default: "#industries" }
    },

    // Why Softobiz Section
    whySoftobiz: {
      eyebrow: { type: String, default: "WHY SOFTOBIZ" },
      heading: { type: String, default: "Engineers close to your business." },
      description: {
        type: String,
        default:
          "Direct access, reusable foundations and a team that stays with the work."
      },
      blocks: [
        {
          number: { type: String, default: "01" },
          title: { type: String, default: "" },
          description: { type: String, default: "" },
          linkText: { type: String, default: "" },
          linkUrl: { type: String, default: "/contact-us" }
        }
      ]
    },

    // FAQ Header
    faqSection: {
      eyebrow: { type: String, default: "QUESTIONS, ANSWERED" },
      heading: { type: String, default: "What enterprise leaders ask us first." },
      description: { type: String, default: "Straight answers, before the first call." },
      linkText: { type: String, default: "Ask something else" },
      linkUrl: { type: String, default: "/contact-us" }
    },

    // Contact CTA Section
    contactCta: {
      heading: { type: String, default: "Start with your first Greenlight use case." },
      description: {
        type: String,
        default:
          "Bring us a software delivery, enterprise AI or operations challenge. We will help you define a practical first use case and the checks needed to move it forward."
      },
      buttonText: { type: String, default: "Discuss your first Greenlight use case" },
      buttonLink: { type: String, default: "/contact-us" }
    },

    // Footer Management
    footer: {
      logoUrl: { type: String, default: "" },
      tagline: {
        type: String,
        default: "Engineering that works. Partnership that lasts."
      },
      ctaText: { type: String, default: "Talk to an Expert" },
      ctaLink: { type: String, default: "/contact-us" },
      socialLinks: [
        {
          platform: { type: String, default: "" },
          url: { type: String, default: "#" }
        }
      ],
      columns: [
        {
          heading: { type: String, default: "" },
          links: [
            {
              label: { type: String, default: "" },
              url: { type: String, default: "/" }
            }
          ]
        }
      ],
      offices: [
        {
          city: { type: String, default: "" },
          addressLine1: { type: String, default: "" },
          addressLine2: { type: String, default: "" }
        }
      ],
      legalLinks: [
        {
          label: { type: String, default: "" },
          url: { type: String, default: "#" }
        }
      ],
      copyrightText: {
        type: String,
        default:
          "© 2026 Softobiz Technologies. Australia · United States · Middle East · India."
      }
    }
  },
  { timestamps: true }
);

const HomepageContent = mongoose.model("HomepageContent", homepageContentSchema);

module.exports = HomepageContent;
