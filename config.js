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
        "label": "Academic Projects",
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
      "nav": "Academic Projects",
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
          "Designed and built Azure test infrastructure to validate proposed network and security configurations.",
          "Developed Terraform modules for Palo Alto firewall deployment and Panorama registration.",
          "Implemented hub-and-spoke networking using Azure Virtual Network Manager and Virtual WAN.",
          "Supported infrastructure deployments through existing Git-based CI/CD workflows and maintained operational documentation."
        ]
      },
      {
        "title": "DevOps / Cloud Engineer — Network Automation",
        "org": "Dimensions Technologies | Global hotel enterprise",
        "dates": "May 2024 – Dec 2025",
        "logo": "",
        "bullets": [
          "Developed Ansible playbooks and custom modules for multi-vendor enterprise network automation.",
          "Developed Python automation and API integrations to support infrastructure workflows.",
          "Implemented Ansible automation tasks integrating Nautobot and ServiceNow-driven change workflows.",
          "Automated Arista EOS upgrades using CloudVision Portal and maintained Docker-based automation environments and technical documentation."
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
          "Postgraduate studies focused on cloud computing technologies, enterprise infrastructure and systems administration.",
          "Practical experience with Windows Server infrastructure, virtualization, identity management and Microsoft 365 administration.",
          "Academic case study: Contoso Pharmaceuticals — enterprise Windows Server infrastructure."
        ]
      },
      {
        "title": "Bachelor of Information Technology (BIT)",
        "org": "York University, Toronto",
        "dates": "Sept 2016 – Dec 2022",
        "logo": "",
        "bullets": [
          "Completed a Bachelor of Information Technology, providing the academic foundation for my subsequent work in cloud infrastructure and network automation."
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
    },
    {
      "icon": "linkedin",
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/saaed-chaudhry/"
    }
  ],
  "coursework": {
    "intro": "Academic projects and practical labs",
    "html": "<div class=\"academic-grid coursework-grid\" style=\"display:grid;grid-template-columns:minmax(0,1fr);gap:18px\"><article class=\"academic-card coursework-card\" style=\"display:flex;flex-direction:column;gap:16px;min-width:0\"><div class=\"cw-header\" style=\"display:flex;align-items:center;gap:14px;flex-wrap:wrap\"><span class=\"cw-icon\" style=\"display:inline-flex;padding:12px;background:#102A3D;color:#F8E7AC;border-radius:9px\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/></svg></span><div><p class=\"cw-kicker\" style=\"color:#F8E7AC;font-weight:800!important;font-size:28px!important;line-height:1.25\">Windows Server Infrastructure Services · CLCT4003</p><h3 style=\"font-size:22px!important;font-weight:700!important;line-height:1.25;margin:6px 0 0\">Contoso Pharmaceuticals — Case Project</h3></div></div><p>The objective of this project was to deploy and configure a multi-server Windows Server infrastructure, implementing essential enterprise services for centralized administration, network management, security, storage and disaster recovery.</p><p>Using VMware Workstation, I deployed three Windows Server 2019 instances, including a Server Core domain controller and two Desktop Experience servers. I configured Active Directory Domain Services, domain password policies, DHCP scopes, superscopes, reservations and DNS forwarding. I implemented storage pools, virtual disks and iSCSI connectivity between servers. Additionally, I deployed a virtual machine using Hyper-V and configured Hyper-V Replica to support disaster recovery. Throughout the project, I used PowerShell and graphical management tools to configure, troubleshoot and verify the infrastructure.</p><div class=\"cw-rule\" style=\"border-top:1px solid #52758C\"></div><h4 style=\"color:#F8E7AC;margin:10px 0 4px;font-size:24px!important;font-weight:800!important;line-height:1.3\">Key implementations</h4><div class=\"cw-highlights\" style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px\"><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11zM9 12l2 2 4-4\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Identity & security</strong><span>Active Directory and Group Policy</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M12 8v4M5 16v-4h14v4\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Network services</strong><span>DHCP and DNS</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Enterprise storage</strong><span>Storage pools and iSCSI</span></div><div class=\"cw-highlight\" style=\"display:flex;flex-direction:column;gap:6px;padding:15px;background:#244B65;border:1px solid #52758C;border-radius:9px;color:#EDF4F8\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/></svg><strong style=\"font-size:20px!important;font-weight:800!important;line-height:1.35\">Virtualization</strong><span>Hyper-V and disaster recovery</span></div></div><h4 style=\"color:#F8E7AC;margin:10px 0 4px;font-size:24px!important;font-weight:800!important;line-height:1.3\">Technologies</h4><div class=\"cw-tags\" style=\"display:flex;flex-wrap:wrap;gap:8px\"><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Windows Server 2019</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">VMware Workstation</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">PowerShell</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Active Directory</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Group Policy</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">DHCP</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">DNS</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">iSCSI</span><span style=\"background:#76574B;color:white;padding:5px 10px;border-radius:6px;font-size:13px\">Hyper-V</span></div><div class=\"cw-evidence\" style=\"display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#102A3D;padding:16px;border-radius:10px;border:1px solid #52758C\"><span class=\"cw-icon\" style=\"display:inline-flex;padding:12px;background:#102A3D;color:#F8E7AC;border-radius:9px\"><svg aria-hidden=\"true\" width=\"25\" height=\"25\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 2h8l4 4v16H6zM14 2v5h5M9 12h6M9 16h6\"/></svg></span><div><strong style=\"font-size:22px!important;font-weight:800!important;line-height:1.35\">Project Documentation</strong><p>Explore the lab environment, infrastructure configuration and implementation results.</p></div><a style=\"display:inline-block;background:#326C96;color:white;padding:10px 15px;border-radius:7px;text-decoration:none;font-weight:700\" href=\"assets/work-samples/windows-server-case-project.pdf\" target=\"_blank\" rel=\"noopener\">View Project ↗</a></div></article></div>"
  },
  "certifications": {
    "intro": "Previously earned credentials in cloud computing and IT infrastructure.",
    "html": "<div class=\"academic-grid credential-grid\"><article class=\"academic-card credential-card\"><div style=\"display:flex;align-items:center;gap:12px;margin-bottom:10px\"><span style=\"font-size:30px;font-weight:800;color:#232f3e\">aws<span style=\"color:#e58b00\">⌣</span></span><p class=\"credential-issuer\">Amazon Web Services</p></div><h3>AWS Certified Solutions Architect – Associate</h3><a class=\"credential-link\" href=\"assets/certificates/aws-solutions-architect.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><div style=\"display:flex;align-items:center;gap:12px;margin-bottom:10px\"><svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-label=\"Microsoft\"><path fill=\"#f25022\" d=\"M0 0h15v15H0z\"/><path fill=\"#7fba00\" d=\"M17 0h15v15H17z\"/><path fill=\"#00a4ef\" d=\"M0 17h15v15H0z\"/><path fill=\"#ffb900\" d=\"M17 17h15v15H17z\"/></svg><p class=\"credential-issuer\">Microsoft</p></div><h3>Microsoft Certified: Azure Administrator Associate</h3><a class=\"credential-link\" href=\"assets/certificates/azure-administrator.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><div style=\"display:flex;align-items:center;gap:12px;margin-bottom:10px\"><span style=\"font-size:30px;font-weight:800;color:#232f3e\">aws<span style=\"color:#e58b00\">⌣</span></span><p class=\"credential-issuer\">Amazon Web Services</p></div><h3>AWS Certified Cloud Practitioner</h3><a class=\"credential-link\" href=\"assets/certificates/aws-cloud-practitioner.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article><article class=\"academic-card credential-card\"><div style=\"display:flex;align-items:center;gap:12px;margin-bottom:10px\"><span style=\"font-size:30px;font-weight:800;color:#4285f4\">G</span><p class=\"credential-issuer\">Google · Coursera</p></div><h3>Google IT Support Certificate</h3><a class=\"credential-link\" href=\"assets/certificates/google-it-support.pdf\" target=\"_blank\" rel=\"noopener\">View certificate ↗</a></article></div>"
  }
};
window.SITE = SITE;

// Attach the transcript link to the rendered York education entry.
(function () {
  function addTranscript() {
    const section = document.getElementById('education');
    if (!section || section.querySelector('[data-york-transcript]')) return;
    const title = Array.from(section.querySelectorAll('h3,h4,p,span,div,strong')).find(el => el.children.length === 0 && el.textContent.trim() === 'Bachelor of Information Technology (BIT)');
    if (!title) return;
    let card = title.closest('article,.timeline-item,.edu-card,.education-card,.card,li');
    if (!card || !card.textContent.includes('York University')) {
      card = title.parentElement;
      while (card && card !== section && !card.textContent.includes('York University')) card = card.parentElement;
    }
    if (!card || card === section) return;
    const block = document.createElement('div');
    block.dataset.yorkTranscript = 'true';
    block.style.cssText = 'margin-top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:6px';
    const a = document.createElement('a');
    a.href = "https://drive.google.com/file/d/109qQTf8UvzhzXKgCxIcNDav2jzPVydCt/view?usp=sharing";
    a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = 'View Academic Transcript ↗';
    a.style.cssText = 'display:inline-block;background:#20577F;color:#fff;padding:10px 15px;border-radius:7px;text-decoration:none;font-weight:700';
    const note = document.createElement('small');
    note.textContent = 'Password-protected PDF. Password provided separately.';
    block.append(a,note); card.append(block);
  }
  function start() { new MutationObserver(addTranscript).observe(document.body,{childList:true,subtree:true}); addTranscript(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();

(function(){
 function enhance(){
  const edu=document.getElementById('education');
  if(edu){for(const li of edu.querySelectorAll('li')){if(li.textContent.trim().startsWith('Academic case study: Contoso Pharmaceuticals')&&!li.querySelector('a')){const a=document.createElement('a');a.href='#coursework';a.textContent='View academic case study ↗';a.style.cssText='display:inline-block;margin-left:8px;font-weight:700;text-decoration:underline';li.append(' ',a);}}}
  const cw=document.getElementById('coursework'); if(cw){for(const h of cw.querySelectorAll('h2')){for(const n of h.childNodes){if(n.nodeType===3&&/Coursework/i.test(n.textContent))n.textContent=n.textContent.replace(/Coursework/i,'Academic Projects');}}}
  // Hide appearance commands in the command palette without disabling search.
  for(const el of document.querySelectorAll('button,[role="option"],[role="menuitem"],li')){
   const t=el.textContent.trim(); if(/^(Toggle light\s*\/\s*dark mode|Accent colou?r\s*[·:—-]|Layout style\s*[·:—-]|Font\s*[·:—-])/i.test(t)&&t.length<120){el.style.setProperty('display','none','important');}
  }
  for(const el of document.querySelectorAll('div,span,p,h3,h4')){if(el.children.length===0&&el.textContent.trim().toUpperCase()==='THEME'&&el.closest('[role="dialog"],dialog,[class*="palette"],[class*="command"],[id*="palette"],[id*="command"]'))el.style.setProperty('display','none','important');}
 }
 function start(){enhance();new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
