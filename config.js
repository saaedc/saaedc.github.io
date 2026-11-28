/* Portfolio content — based on Portfolio Starter Kit. */
const SITE = {
  "theme": {
    "palette": "slate",
    "style": "soft",
    "defaultMode": "auto",
    "font": "system"
  },
  "guide": {
    "show": false
  },
  "community": {
    "show": false,
    "label": "Portfolio Community",
    "url": ""
  },
  "site": {
    "url": "https://saaedc.github.io/",
    "title": "Saaed Chaudhry — Professional Portfolio",
    "description": "Professional Cloud & DevOps Portfolio.",
    "ogImage": "assets/img/og-image.svg",
    "locale": "en"
  },
  "nav": {
    "brand": "Saaed Chaudhry",
    "showThemeToggle": true,
    "showDotRail": false,
    "commandPalette": true
  },
  "hero": {
    "statusText": "Cloud Computing Technologies",
    "statusOpen": true,
    "eyebrow": "Hi, my name is",
    "name": "Saaed Chaudhry",
    "nameHighlight": "Chaudhry",
    "tagline": "Cloud & DevOps Engineer",
    "typewriter": false,
    "primaryCta": {
      "label": "View my work",
      "href": "#projects"
    },
    "secondaryCta": {
      "label": "About me",
      "href": "#about"
    },
    "cv": {
      "show": true,
      "label": "Download Resume",
      "file": "assets/cv.pdf"
    },
    "glanceTitle": "At a glance",
    "glance": [
      {
        "icon": "map-pin",
        "label": "Based in",
        "value": "Brampton, Ontario",
        "href": "#about"
      },
      {
        "icon": "user",
        "label": "About",
        "value": "Who I am",
        "href": "#about"
      },
      {
        "icon": "briefcase",
        "label": "Experience",
        "value": "My journey",
        "href": "#experience"
      },
      {
        "icon": "folder",
        "label": "Projects",
        "value": "See my work",
        "href": "#projects"
      }
    ]
  },
  "sections": [
    {
      "id": "about",
      "nav": "About",
      "show": true
    },
    {
      "id": "experience",
      "nav": "Experience",
      "show": true
    },
    {
      "id": "education",
      "nav": "Education",
      "show": true
    },
    {
      "id": "skills",
      "nav": "Skills",
      "show": true
    },
    {
      "id": "projects",
      "nav": "Projects",
      "show": true
    },
    {
      "id": "contact",
      "nav": "Contact",
      "show": true
    }
  ],
  "about": {
    "intro": "Professional background",
    "photo": "assets/img/profile-mark.svg",
    "photoAlt": "SC initials graphic",
    "paragraphs": [
      "Cloud & DevOps Engineer with three years of professional experience in cloud infrastructure and network automation, primarily within Microsoft Azure. Experienced in Terraform module development, Ansible automation, Python scripting, cloud networking and security.",
      "I am currently pursuing a postgraduate certificate in Cloud Computing Technologies at George Brown Polytechnic, building on my Bachelor of Information Technology from York University."
    ],
    "interests": [
      "Cloud infrastructure",
      "Automation",
      "DevOps",
      "Cloud security"
    ],
    "quickFacts": [
      {
        "label": "Location",
        "value": "Brampton, Ontario"
      },
      {
        "label": "Email",
        "value": "saaedchaudhry@georgebrown.ca"
      }
    ]
  },
  "experience": {
    "intro": "Three years of professional experience at Dimensions Technologies (Dec 2022 – Dec 2025), across two client engagements.",
    "items": [
      {
        "title": "DevOps / Cloud Engineer — Cloud & Network Engineering",
        "org": "Dimensions Technologies | Financial institution",
        "dates": "Dec 2022 – Dec 2025 (overall employment)",
        "logo": "",
        "bullets": [
          "Designed and built Azure test infrastructure for PCI and non-PCI environments to validate network and security configurations.",
          "Developed reusable Terraform modules for Palo Alto virtual firewall deployments, including VM provisioning, licensing, Panorama registration and retrieval of existing secrets.",
          "Designed and implemented Azure hub-and-spoke architectures using AVNM and vWAN for secure connectivity and centralized governance.",
          "Used Git to submit infrastructure changes through existing CI/CD workflows for validation, deployment and module publishing.",
          "Authored operational runbooks and technical documentation for incident handling and knowledge transfer."
        ]
      },
      {
        "title": "DevOps / Cloud Engineer — Network Automation",
        "org": "Dimensions Technologies | Global hotel enterprise",
        "dates": "Same employment period",
        "logo": "",
        "bullets": [
          "Developed idempotent Ansible automation for multi-vendor network port management, comparing current and desired states before applying changes.",
          "Implemented vendor-specific module selection, leveraging existing modules where supported and developing custom modules for Ruckus and Huawei.",
          "Developed Python automation and API integrations, including Ansible-side Nautobot updates and ServiceNow change request closure.",
          "Automated Arista EOS upgrades through CloudVision Portal with pre-checks, compliance validation, rollback procedures and post-upgrade verification.",
          "Maintained Docker-based automation environments and authored technical documentation, runbooks and onboarding materials."
        ]
      }
    ]
  },
  "education": {
    "intro": "Academic background and previously earned credentials",
    "items": [
      {
        "title": "Postgraduate Certificate, Cloud Computing Technologies",
        "org": "George Brown Polytechnic, Toronto",
        "dates": "Sept 2026 – Aug 2027 (expected)",
        "logo": "",
        "bullets": [
          "Relevant coursework: Windows Server Management, Microsoft 365 Administration."
        ]
      },
      {
        "title": "Bachelor of Information Technology (BIT)",
        "org": "York University, Toronto",
        "dates": "Sept 2016 – Dec 2022",
        "logo": "",
        "bullets": []
      },
      {
        "title": "Professional certifications",
        "org": "AWS, Microsoft and Google",
        "dates": "Previously earned",
        "logo": "",
        "bullets": [
          "AWS Certified Solutions Architect – Associate (expired)",
          "Microsoft Certified: Azure Administrator Associate (expired)",
          "Google IT Support Professional Certificate (previously earned)"
        ]
      }
    ]
  },
  "skills": {
    "intro": "Technical toolkit",
    "groups": [
      {
        "name": "Microsoft Azure",
        "items": [
          "Azure VNets",
          "Virtual Machines",
          "NSGs",
          "Entra ID",
          "RBAC",
          "Private Endpoints",
          "AVNM",
          "vWAN"
        ]
      },
      {
        "name": "Amazon Web Services",
        "items": [
          "EC2",
          "S3",
          "VPC",
          "IAM",
          "Security Groups"
        ]
      },
      {
        "name": "Infrastructure as Code & Automation",
        "items": [
          "Terraform",
          "Ansible Automation Platform",
          "Nautobot",
          "ServiceNow",
          "Arista CloudVision Portal"
        ]
      },
      {
        "name": "Scripting & DevOps",
        "items": [
          "Python",
          "Bash",
          "Git",
          "GitLab",
          "CI/CD workflows",
          "Jira",
          "Confluence"
        ]
      },
      {
        "name": "Virtualization & Containers",
        "items": [
          "VMware",
          "Docker"
        ]
      },
      {
        "name": "Networking & Security",
        "items": [
          "Hub-and-spoke architectures",
          "Routing",
          "Firewalling",
          "Identity and access management",
          "Network troubleshooting"
        ]
      }
    ]
  },
  "projects": {
    "filters": false,
    "intro": "Selected professional automation projects. Workflow diagrams are conceptual reconstructions.",
    "items": [
      {
        "featured": true,
        "title": "Azure Firewall Deployment Automation",
        "description": "Reusable Terraform module for deploying and onboarding Palo Alto firewalls in Azure.",
        "image": "assets/img/terraform.svg",
        "tags": [
          "Terraform",
          "Azure",
          "Palo Alto",
          "Panorama",
          "Git"
        ],
        "links": [
          {
            "type": "details",
            "label": "View workflow diagram",
            "url": "assets/img/terraform.svg"
          }
        ]
      },
      {
        "featured": true,
        "title": "Enterprise Network Automation",
        "description": "Idempotent Ansible automation for managing network ports across multiple vendors.",
        "image": "assets/img/ansible.svg",
        "tags": [
          "Ansible",
          "Python",
          "Nautobot",
          "ServiceNow",
          "Idempotency"
        ],
        "links": [
          {
            "type": "details",
            "label": "View workflow diagram",
            "url": "assets/img/ansible.svg"
          }
        ]
      }
    ]
  },
  "contact": {
    "intro": "Get in touch",
    "heading": "Let’s connect",
    "text": "For professional opportunities or questions about my work, please reach out by email or GitHub.",
    "email": "saaedchaudhry@georgebrown.ca",
    "emailButtonLabel": "Send me an email",
    "form": false,
    "formAction": ""
  },
  "footer": {
    "tagline": "Thanks for stopping by.",
    "repo": {
      "label": "View the code on GitHub",
      "url": "https://github.com/saaedc/saaedc.github.io"
    },
    "showCredit": true
  },
  "social": [
    {
      "icon": "github",
      "label": "GitHub",
      "url": "https://github.com/saaedc"
    },
    {
      "icon": "mail",
      "label": "Email",
      "url": "mailto:saaedchaudhry@georgebrown.ca"
    }
  ]
};
window.SITE = SITE;
