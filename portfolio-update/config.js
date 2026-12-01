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
      "I am a Cloud & DevOps Engineer with three years of professional experience in cloud infrastructure and network automation, primarily within Microsoft Azure. Experienced in Terraform module development, Ansible automation, Python scripting, cloud networking and security.",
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
        "bullets": [],
        "links": [
          { "label": "View Academic Projects", "url": "#coursework" }
        ]
      },
      {
        "title": "Bachelor of Information Technology (BIT)",
        "org": "York University, Toronto",
        "dates": "Sept 2016 – Dec 2022",
        "logo": "",
        "bullets": [],
        "links": [
          { "label": "View Transcript", "url": "https://drive.google.com/file/d/109qQTf8UvzhzXKgCxIcNDav2jzPVydCt/view?usp=sharing" }
        ],
        "note": "Password-protected document. Access credentials are provided separately to authorized reviewers."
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
      "icon": "linkedin",
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/saaed-chaudhry"
    },
    {
      "icon": "mail",
      "label": "Email",
      "url": "mailto:saaedchaudhry@georgebrown.ca"
    }
  ],
  "coursework": {
    "intro": "Academic projects and practical labs",
    "html": "<div class=\"academic-grid coursework-grid\" style=\"display:grid;grid-template-columns:minmax(0,1fr);gap:18px\"><article class=\"academic-card coursework-card\" style=\"display:flex;flex-direction:column;gap:16px;min-width:0\"><div class=\"cw-header\" style=\"display:flex;align-items:center;gap:14px;flex-wrap:wrap\"><span class=\"cw-icon\" style=\"display:inline-flex;padding:12px;background:#102A3D;color:#F8E7AC;border-radius:9px\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/></svg></span><div><p class=\"cw-kicker\" style=\"color:#F8E7AC;font-weight:800!important;font-size:28px!important;line-height:1.25\">Windows Server Infrastructure Services · CLCT4003</p><h3 style=\"font-size:22px!important;font-weight:700!important;line-height:1.25;margin:6px 0 0\">Contoso Pharmaceuticals — Case Project</h3></div></div><p>The objective of this project was to deploy and configure a multi-server Windows Server infrastructure, implementing essential enterprise services for centralized administration, network management, security, storage and disaster recovery.</p><p>Using VMware Workstation, I deployed three Windows Server 2019 instances, including a Server Core domain controller and two Desktop Experience servers. I configured Active Directory Domain Services, domain password policies, DHCP scopes, superscopes, reservations and DNS forwarding. I implemented storage pools, virtual disks and iSCSI connectivity between servers. Additionally, I deployed a virtual machine using Hyper-V and configured Hyper-V Replica to support disaster recovery. Throughout the project, I used PowerShell and graphical management tools to configure, troubleshoot and verify the infrastructure.</p><div class=\"cw-rule\" style=\"border-top:1px solid #52758C\"></div><h4 style=\"color:#F8E7AC;margin:10px 0 4px;font-size:24px!important;font-weight:800!important;line-height:1.3\">Key implementations</h4><div class=\"cw-highlights\" style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px\"><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 12l2 2 4-4\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Identity & security</strong><span>Active Directory and Group Policy</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M12 8v4M5 16v-4h14v4\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Network services</strong><span>DHCP and DNS</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Enterprise storage</strong><span>Storage pools and iSCSI</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Virtualization</strong><span>Hyper-V and disaster recovery</span></div></div><h4 style=\"color:#F8E7AC;margin:10px 0 4px;font-size:24px!important;font-weight:800!important;line-height:1.3\">Technologies</h4><div class=\"cw-tags\" style=\"display:flex;flex-wrap:wrap;gap:8px\"><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Windows Server 2019</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">VMware Workstation</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">PowerShell</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Active Directory</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Group Policy</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">DHCP</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">DNS</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">iSCSI</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Hyper-V</span></div><div class=\"cw-evidence\" style=\"display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#102A3D;padding:16px;border-radius:10px;border:1px solid #52758C\"><span class=\"cw-icon\" style=\"display:inline-flex;padding:12px;background:#102A3D;color:#F8E7AC;border-radius:9px\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2h8l4 4v16H6zM14 2v5h5M9 12h6M9 16h6\"/></svg></span><div><strong style=\"font-size:22px!important;font-weight:800!important;line-height:1.35\">Project Documentation</strong><p>Explore the lab environment, infrastructure configuration and implementation results.</p></div><a style=\"display:inline-block;background:#326C96;color:white;padding:10px 15px;border-radius:7px;text-decoration:none;font-weight:700\" href=\"assets/work-samples/windows-server-case-project.pdf\" target=\"_blank\" rel=\"noopener\">View Project ↗</a></div></article><article class=\"academic-card\"><h3>Microsoft 365 Administration</h3><p>Work sample to be added.</p></article></div>"
  },
  "certifications": {
    "intro": "Professional credentials earned in cloud computing and IT infrastructure.",
    "html": "<div class=\"academic-grid credential-grid\"><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Amazon Web Services</p><h3>AWS Certified Solutions Architect – Associate</h3><p>Issued: Jun 15, 2023</p><p>Expired: Jun 15, 2026</p><a class=\"credential-link\" href=\"assets/certificates/aws-solutions-architect.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Microsoft</p><h3>Microsoft Certified: Azure Administrator Associate</h3><p>Issued: Oct 17, 2023</p><p>Expired: Oct 17, 2024</p><a class=\"credential-link\" href=\"assets/certificates/azure-administrator.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Amazon Web Services</p><h3>AWS Certified Cloud Practitioner</h3><p>Issued: Mar 2, 2023</p><p>Expired: Mar 2, 2026</p><a class=\"credential-link\" href=\"assets/certificates/aws-cloud-practitioner.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><p class=\"credential-issuer\">Google · Coursera</p><h3>Google IT Support Certificate</h3><p>Issued: Feb 15, 2022</p><p>Completed · No expiry stated</p><a class=\"credential-link\" href=\"assets/certificates/google-it-support.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article></div>"
  }
};
window.SITE = SITE;
