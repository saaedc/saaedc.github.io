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
      "href": "#coursework"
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
        "label": "Coursework",
        "value": "Academic work",
        "href": "#coursework"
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
      "id": "skills",
      "nav": "Skills",
      "show": true
    },
    {
      "id": "education",
      "nav": "Education",
      "show": true
    },
    {
      "id": "coursework",
      "nav": "Coursework",
      "show": true
    },
    {
      "id": "certifications",
      "nav": "Certifications",
      "show": true
    },
    {
      "id": "experience",
      "nav": "Experience",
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
    "intro": "Three years of professional experience at Dimensions Technologies (Dec 2022 – Dec 2025), across two client engagements.",
    "items": [
      {
        "title": "DevOps / Cloud Engineer — Cloud & Network Engineering",
        "org": "Dimensions Technologies | Financial institution",
        "dates": "Dec 2022 – May 2024",
        "logo": "",
        "bullets": [
          "Focused on Azure infrastructure, cloud networking, security and infrastructure automation using Terraform."
        ]
      },
      {
        "title": "DevOps / Cloud Engineer — Network Automation",
        "org": "Dimensions Technologies | Global hotel enterprise",
        "dates": "May 2024 – Dec 2025",
        "logo": "",
        "bullets": [
          "Focused on enterprise network automation, multi-vendor device configuration and platform integrations using Ansible and Python."
        ]
      }
    ]
  },
  "education": {
    "intro": "Academic background",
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
    "text": "For professional opportunities or questions about my work, please reach out by email.",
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
  ],
  "coursework": {
    "intro": "Academic projects and practical labs",
    "html": "<div class=\"academic-grid\"><article class=\"academic-card\"><h3>Windows Server Management</h3><p>Work sample to be added.</p></article><article class=\"academic-card\"><h3>Microsoft 365 Administration</h3><p>Work sample to be added.</p></article></div>"
  },
  "certifications": {
    "intro": "Professional credentials earned in cloud computing and IT infrastructure.",
    "html": "<div class=\"academic-grid credential-grid\"><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Amazon Web Services</p><h3>AWS Certified Solutions Architect – Associate</h3><p>Issued: Jun 15, 2023</p><p>Expired: Jun 15, 2026</p><a class=\"credential-link\" href=\"assets/certificates/aws-solutions-architect.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Microsoft</p><h3>Microsoft Certified: Azure Administrator Associate</h3><p>Issued: Oct 17, 2023</p><p>Expired: Oct 17, 2024</p><a class=\"credential-link\" href=\"assets/certificates/azure-administrator.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Amazon Web Services</p><h3>AWS Certified Cloud Practitioner</h3><p>Issued: Mar 2, 2023</p><p>Expired: Mar 2, 2026</p><a class=\"credential-link\" href=\"assets/certificates/aws-cloud-practitioner.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Google · Coursera</p><h3>Google IT Support Certificate</h3><p>Issued: Feb 15, 2022</p><p>Completed · No expiry stated</p><a class=\"credential-link\" href=\"assets/certificates/google-it-support.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article></div>"
  }
};
window.SITE = SITE;
