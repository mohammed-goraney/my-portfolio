/**
 * Lightweight i18n (EN / AR)
 * Zero external dependencies. Dictionary-based lookup with a React context
 * that only re-renders consumers when the language changes.
 * Translates UI chrome (labels, nav, section titles, CTAs). Content-rich
 * data (course names, certificate titles) stays in English for credibility.
 */
import React, { createContext, useContext, useEffect, useState } from 'react'

export type Locale = 'en' | 'ar'

const STORAGE_KEY = 'portfolio.locale'

export interface Dictionary {
  // navigation
  navHome: string
  navJourney: string
  navCourses: string
  navProjects: string
  navSkills: string
  navContact: string
  contactMe: string
  toggleMenu: string

  // hero
  heroCtaProjects: string
  heroCtaContact: string
  heroLinkedIn: string
  heroCv: string
  heroVerified: string
  heroAvailable: string
  heroScroll: string
  heroTargetRoles: string

  // pixel statement
  pixelStatementEyebrow: string

  // journey
  journeyTitle: string
  journeySubtitle: string

  // social proof
  socialProofTitle: string
  socialProofSubtitle: string
  socialProofCertifications: string
  socialProofCertIntro: string
  socialProofCertLink: string
  socialProofCertFullSize: string
  socialProofKeyAchievements: string
  socialProofYearsExp: string
  socialProofLabs: string
  socialProofHours: string
  socialProofTech: string
  socialProofCerts: string
  socialProofViewCert: string
  socialProofBadges: string
  socialProofRecommendations: string
  socialProofRecommendationsText: string

  // courses
  coursesTitle: string
  coursesSubtitle: string
  coursesEmpty: string
  filterAll: string
  filterNetworking: string
  filterDevOps: string
  filterSoftSkills: string
  filterProfessional: string
  filterProductivity: string
  filterTechnical: string
  filterProfessionalDevelopment: string
  filterAdditionalTraining: string
  viewCertificate: string
  credential: string

  // projects
  projectsTitle: string
  projectsSubtitle: string
  realProjectLabel: string
  caseStudyLabel: string
  theChallenge: string
  theApproach: string
  measurableOutcomes: string
  whatILearned: string
  source: string
  complexity: string

  // skills
  skillsTitle: string
  skillsSubtitle: string
  verifiedSkill: string

  // contact
  contactTitle: string
  contactSubtitle: string
  contactName: string
  contactEmail: string
  contactMessage: string
  contactSubmit: string
  contactSending: string
  contactSuccess: string
  contactError: string
  contactOrEmail: string
  contactEmailLabel: string
  contactInfoTitle: string
  contactQuickProjects: string
  contactQuickTimeline: string
  contactQuickSkills: string
  contactNamePlaceholder: string
  contactEmailPlaceholder: string
  contactMessagePlaceholder: string
  contactSuccessText: string
  contactErrorText: string
  contactRetry: string
  contactDelivered: string
  // footer / misc
  footerRights: string
  closeLightbox: string
  scrollToTop: string

  // hero content
  heroEyebrow: string
  heroRole: string
  heroValueProposition: string
  heroSupportingText: string

  // pixel statement content
  pixelLine1: string
  pixelLine2: string
  pixelLine3: string
  pixelWord1: string
  pixelWord2: string
  pixelWord3: string
  pixelWord4: string

  // journey content
  journeyIntro: string
  milestone0Title: string
  milestone0Desc: string
  milestone0Details: string
  milestone1Title: string
  milestone1Desc: string
  milestone1Details: string
  milestone2Title: string
  milestone2Desc: string
  milestone2Details: string
  milestone3Title: string
  milestone3Desc: string
  milestone3Details: string
  milestone4Title: string
  milestone4Desc: string
  milestone4Details: string
  milestone5Title: string
  milestone5Desc: string
  milestone5Details: string
  journeyNowTitle: string
  journeyNowDesc: string
  journeyNowKeyword1: string
  journeyNowKeyword2: string
  journeyNowKeyword3: string
  journeyNowKeyword4: string
  journeyCTA: string

  // docker project content
  dockerTitle: string
  dockerShortDesc: string
  dockerFullDesc: string
  dockerChallenge: string
  dockerApproach: string
  dockerApproachMethod: string
  dockerResult1Title: string
  dockerResult1Desc: string
  dockerResult2Title: string
  dockerResult2Desc: string
  dockerResult3Title: string
  dockerResult3Desc: string
  dockerLesson1: string
  dockerLesson2: string
  dockerLesson3: string
  dockerDecision1: string
  dockerDecision2: string
  dockerDecision3: string
  dockerDuration: string
  dockerMicroLabel: string

  // enterprise network project content
  enterpriseTitle: string
  enterpriseShortDesc: string
  enterpriseFullDesc: string
  enterpriseChallenge: string
  enterpriseApproach: string
  enterpriseApproachMethod: string
  enterpriseResult1Title: string
  enterpriseResult1Desc: string
  enterpriseResult2Title: string
  enterpriseResult2Desc: string
  enterpriseResult3Title: string
  enterpriseResult3Desc: string
  enterpriseLesson1: string
  enterpriseLesson2: string
  enterpriseLesson3: string
  enterpriseDecision1: string
  enterpriseDecision2: string
  enterpriseDecision3: string
  enterpriseDuration: string
  enterpriseMicroLabel: string

  // social proof content
  achievement1: string
  achievement2: string
  achievement3: string
  achievement4: string
  achievement5: string
  achievement6: string
  badge1Label: string
  badge2Label: string
  badge3Label: string

  // skills content
  skillsIntro: string
  skillsYrs: string
  skillCat0Name: string
  skillCat0Desc: string
  skillCat1Name: string
  skillCat1Desc: string
  skillCat2Name: string
  skillCat2Desc: string
  skillCat3Name: string
  skillCat3Desc: string
  skillCat4Name: string
  skillCat4Desc: string
  skillCat5Name: string
  skillCat5Desc: string

  skillsSummaryCategories: string
  skillsSummaryTotal: string
  skillsSummaryAvg: string
  skillsSummaryYears: string
}

export const en: Dictionary = {
  navHome: 'Home',
  navJourney: 'Journey',
  navCourses: 'Courses',
  navProjects: 'Projects',
  navSkills: 'Skills',
  navContact: 'Contact',
  contactMe: 'Contact Me',
  toggleMenu: 'Toggle menu',

  heroCtaProjects: 'View My Projects',
  heroCtaContact: 'Get In Touch',
  heroLinkedIn: 'LinkedIn',
  heroCv: 'Download CV',
  heroVerified: 'Hands-on',
  heroAvailable: 'Available for opportunities',
  heroScroll: 'Scroll',

  pixelStatementEyebrow: "Engineer's Statement",

  journeyTitle: 'My Journey',
  journeySubtitle: 'From passion to expertise',

  socialProofTitle: 'Recognition & Achievements',
  socialProofSubtitle: 'Certifications and validation of expertise',
  socialProofCertifications: 'Certifications',
  socialProofCertIntro: 'Seven certificates issued by',
  socialProofCertLink: 'Networkat',
  socialProofCertFullSize: '— click any certificate to view it full size.',
  socialProofKeyAchievements: 'Key Achievements',
  socialProofYearsExp: 'Years Hands-on Practice',
  socialProofLabs: 'Labs & Projects',
  socialProofHours: 'Learning Hours',
  socialProofTech: 'Technologies',
  socialProofCerts: 'Credentials',
  socialProofViewCert: 'View',
  socialProofBadges: 'Expertise Badges',
  socialProofRecommendations: 'Recommendations',
  socialProofRecommendationsText: 'Endorsed by colleagues and clients on LinkedIn',

  coursesTitle: 'Courses & Continuous Learning',
  coursesSubtitle: 'certificate-backed courses and trainings across networking, DevOps, and professional development',
  coursesEmpty: 'No courses in this category yet.',
  filterAll: 'All',
  filterNetworking: 'Networking',
  filterDevOps: 'DevOps',
  filterSoftSkills: 'Soft Skills',
  filterProfessional: 'Professional',
  filterProductivity: 'Productivity',
  filterTechnical: 'Technical & Systems',
  filterProfessionalDevelopment: 'Professional Development',
  filterAdditionalTraining: 'Additional Training',
  viewCertificate: 'View Certificate',
  credential: 'Credential',

  projectsTitle: 'Case Studies',
  projectsSubtitle: 'Engineering problems, the approach, and measurable outcomes',
  realProjectLabel: 'Hands-on Lab · Portfolio Project',
  caseStudyLabel: 'Case Study',
  theChallenge: 'The Challenge',
  theApproach: 'The Approach',
  measurableOutcomes: 'Measurable Outcomes',
  whatILearned: 'What I Learned',
  source: 'Source',
  complexity: 'complexity',

  skillsTitle: 'Technical Expertise',
  skillsSubtitle: 'Skills developed through hands-on experience',
  verifiedSkill: 'Credential-linked skill',

  contactTitle: "Let's Build Something Great",
  contactSubtitle: 'Get in touch to discuss your next project',
  contactName: 'Your name',
  contactEmail: 'Your email',
  contactMessage: 'Tell me about your project...',
  contactSubmit: 'Send Message',
  contactSending: 'Sending...',
  contactSuccess: 'Message sent! I will get back to you soon.',
  contactError: 'Something went wrong. Please try again or email me directly.',
  contactOrEmail: 'Or email me directly',
  contactEmailLabel: 'Email',

  contactInfoTitle: 'Contact Information',
  contactQuickProjects: 'View Portfolio',
  contactQuickTimeline: 'See Timeline',
  contactQuickSkills: 'View Skills',
  contactNamePlaceholder: 'John Doe',
  contactEmailPlaceholder: 'you@gmail.com',
  contactMessagePlaceholder: 'Tell me about your project...',
  contactSuccessText: "Thank you — I got your message and will reply within 24 hours.",
  contactErrorText: "The message couldn't be sent right now. You can retry below or email me directly.",
  contactRetry: 'Try Again',
  contactDelivered: 'Delivered directly to my inbox · I respond within 24 hours',
  footerRights: 'All rights reserved.',
  closeLightbox: 'Close certificate viewer',
  scrollToTop: 'Scroll to top',

  heroEyebrow: 'IT Support · NOC · Network Operations',
  heroRole: 'IT Support · NOC · Network Operations',
  heroValueProposition:
    'Supporting reliable IT and network operations through hands-on practice in troubleshooting, Cisco IOS, Linux, Docker, and enterprise networking.',
  heroSupportingText:
    'Completed CCNA/CCNP-aligned networking training and Azure AZ-104-focused learning, with hands-on practice in Linux administration, network automation, containerization, and DevOps.',
  heroTargetRoles:
    'Open to junior and entry-level roles in IT Support, NOC Operations, Network Support, Cloud Support, and Linux Administration.',

  pixelLine1: 'Networks that hold.',
  pixelLine2: 'Pipelines that run.',
  pixelLine3: 'Systems that stay up.',
  pixelWord1: 'BUILD',
  pixelWord2: 'SECURE',
  pixelWord3: 'AUTOMATE',
  pixelWord4: 'SCALE',

  journeyIntro:
    'From IT education to specialized expertise in enterprise networking and cloud infrastructure. A continuous journey of learning, certification, and hands-on experience in building secure, scalable systems.',
  milestone0Title: 'Bachelor of Science in Information Technology',
  milestone0Desc: 'Graduated from Future University with a Bachelor of Science in Information Technology',
  milestone0Details: 'Graduated from Future University in 2026 with a foundation in IT fundamentals, networking basics, and system administration.',
  milestone1Title: 'Networking Specialization Journey Begins',
  milestone1Desc: 'Started a focused networking learning and certification path',
  milestone1Details: 'Started the Networkat networking course in February 2025 and began building hands-on labs in enterprise network design.',
  milestone2Title: 'Cisco CCNA-Aligned Training Completed',
  milestone2Desc: 'Completed comprehensive CCNA training through the Networkat platform',
  milestone2Details: 'Mastered networking fundamentals through comprehensive courses and practical labs.',
  milestone3Title: 'CCNP & Azure Cloud Learning Path',
  milestone3Desc: 'Advanced networking study with CCNP topics and Azure-focused infrastructure learning',
  milestone3Details:
    'Progressed through CCNP topics and Azure-focused cloud infrastructure learning with practical design exercises.',
  milestone4Title: 'DevOps & Containerization Skills',
  milestone4Desc: 'Started building foundational Docker and DevOps skills',
  milestone4Details:
    'Started learning Docker and DevOps in 2026 through hands-on labs and practical containerization exercises.',
  milestone5Title: 'Continuous Learning & Specialization',
  milestone5Desc: '13 certificate-backed courses and trainings completed across technical and professional tracks',
  milestone5Details:
    'Continued structured learning in 2026 through courses and trainings from Packt, Coursera, IBM, KodeKloud, Networkat, and specialized providers.',
  journeyNowTitle: 'NOW',
  journeyNowDesc:
    'Deepening expertise in Kubernetes orchestration, preparing for advanced cloud certifications, and exploring edge computing solutions for enterprise networks.',
  journeyNowKeyword1: 'Kubernetes',
  journeyNowKeyword2: 'Advanced Cloud',
  journeyNowKeyword3: 'Edge Computing',
  journeyNowKeyword4: 'Network Automation',
  journeyCTA: 'Ready to collaborate on enterprise networking or cloud infrastructure projects?',

  dockerTitle: 'Docker Example Voting App Lab',
  dockerShortDesc:
    'Deployed a five-service voting application using Docker Compose, integrating Redis and PostgreSQL services over a shared Docker network.',
  dockerFullDesc:
    'Hands-on Docker lab completed after the Docker for Beginners course. Five services communicate over a single Docker network, using Redis for queue-based processing and PostgreSQL for persistence.',
  dockerChallenge:
    'Running multiple containers and making them communicate reliably: service discovery, networking, environment variables, and background worker lifecycle.',
  dockerApproach:
    'Defined all five services in a single docker-compose.yml, wired them through a shared bridge network, and used docker logs to troubleshoot container communication.',
  dockerApproachMethod: 'Docker Compose · Container Orchestration',
  dockerResult1Title: 'Containers',
  dockerResult1Desc: '5 services on 1 network',
  dockerResult2Title: 'Messaging',
  dockerResult2Desc: 'Queue-backed async vote processing',
  dockerResult3Title: 'Skills',
  dockerResult3Desc: 'Networking, env vars, docker logs troubleshooting',
  dockerLesson1: 'Running and debugging multi-container applications with docker logs',
  dockerLesson2: 'Docker networking: service discovery by container name',
  dockerLesson3: 'Environment variables and the role of background workers',
  dockerDecision1: 'Redis as the message queue between Vote App and Worker',
  dockerDecision2: 'PostgreSQL as the single source of truth for votes',
  dockerDecision3: 'One docker-compose.yml to define the whole stack',
  dockerDuration: 'Completed after Docker course',
  dockerMicroLabel: 'Real hands-on lab · Completed',

  enterpriseTitle: 'Enterprise Campus Network — CCNP ENCOR Lab',
  enterpriseShortDesc:
    'Designed and implemented a three-tier enterprise campus network with OSPF routing, VLAN segmentation, inter-VLAN routing, and HSRP gateway redundancy.',
  enterpriseFullDesc:
    'A hands-on Cisco IOS lab based on CCNP ENCOR design principles. It uses Core, Distribution, and Access layers, OSPF Area 0, inter-VLAN routing on the Distribution layer, and separate Layer 2 access switches with redundant uplinks to both Distribution switches.',
  enterpriseChallenge:
    'Designing a network that eliminates single points of failure while maintaining efficient traffic routing and ease of management.',
  enterpriseApproach:
    'Implemented the hierarchical model with LACP EtherChannel on the backbone, HSRP on Distribution SVIs, OSPF Area 0 for Layer 3 routing, and 802.1Q trunks from ACCESS1 and ACCESS2 to both Distribution switches.',
  enterpriseApproachMethod: 'Hierarchical Network Model · Redundancy & HA',
  enterpriseResult1Title: 'High Availability',
  enterpriseResult1Desc: 'HSRP gateway redundancy, LACP EtherChannel, and dual uplinks from each access switch',
  enterpriseResult2Title: 'Network Security',
  enterpriseResult2Desc: 'VLAN isolation, Port Security, PortFast, BPDU Guard, and unused-port shutdown',
  enterpriseResult3Title: 'Dynamic Routing',
  enterpriseResult3Desc: 'OSPF Area 0 for routed campus connectivity and convergence',
  enterpriseLesson1: 'Designing fault-tolerant hierarchical networks using Cisco best practices',
  enterpriseLesson2: 'Configuring Inter-VLAN routing and HSRP for gateway redundancy',
  enterpriseLesson3: 'Applying Port Security, PortFast, BPDU Guard, SSH management, and unused-port shutdown',
  enterpriseDecision1: 'Goraney Technologies corporate structure (HR, Finance, IT, Sales) segmentation',
  enterpriseDecision2: 'EtherChannel between Core switches to maximize backbone bandwidth',
  enterpriseDecision3: 'Keeping access switches Layer 2 and using management VLAN 99 with SSH access',
  enterpriseDuration: 'CCNP ENCOR Hands-on Lab',
  enterpriseMicroLabel: 'CCNP ENCOR · Enterprise Lab',

  achievement1: 'Completed 13 certificate-backed courses and trainings across technical and professional tracks',
  achievement2: 'Two documented hands-on labs covering enterprise networking and containerized applications',
  achievement3: 'Seven Networkat certificates covering networking, cloud, security, and Linux topics',
  achievement4: 'Completed Azure AZ-104-focused cloud infrastructure learning',
  achievement5: 'Built hands-on Docker containerization and DevOps fundamentals through lab practice',
  achievement6: 'Developing practice in enterprise network design, security, and automation',
  badge1Label: 'Network Architect',
  badge2Label: 'Cloud Engineer',
  badge3Label: 'DevOps Enthusiast',

  skillsIntro:
    'Hands-on practice with enterprise networking, cloud infrastructure, and modern DevOps fundamentals through structured labs and learning.',
  skillsYrs: 'yrs practice',
  skillCat0Name: 'Enterprise Networking',
  skillCat0Desc: 'Cisco IOS, CCNA/CCNP-aligned training, routing practice, network design, and security fundamentals.',
  skillCat1Name: 'Cloud Infrastructure',
  skillCat1Desc: 'Azure-focused learning, cloud fundamentals, and infrastructure practice.',
  skillCat2Name: 'Containerization & DevOps',
  skillCat2Desc: 'Docker, Docker Compose, and foundational DevOps workflows for modern infrastructure.',
  skillCat3Name: 'Linux System Administration',
  skillCat3Desc: 'Practical Linux experience for network and infrastructure management.',
  skillCat4Name: 'Network Automation',
  skillCat4Desc: 'Automation tools and practices for network management and efficiency.',
  skillCat5Name: 'Development & Tools',
  skillCat5Desc: 'Version control, collaboration tools, and development practices.',

  skillsSummaryCategories: 'Categories',
  skillsSummaryTotal: 'Total Skills',
  skillsSummaryAvg: 'Avg Level',
  skillsSummaryYears: 'Years of Practice',
}

export const ar: Dictionary = {
  navHome: 'الرئيسية',
  navJourney: 'المسيرة',
  navCourses: 'الدورات',
  navProjects: 'المشاريع',
  navSkills: 'المهارات',
  navContact: 'التواصل',
  contactMe: 'تواصل معي',
  toggleMenu: 'تبديل القائمة',

  heroCtaProjects: 'شاهد مشاريعي',
  heroCtaContact: 'تواصل معي',
  heroLinkedIn: 'لينكدإن',
  heroCv: 'تحميل السيرة الذاتية',
  heroVerified: 'ممارسة عملية',
  heroAvailable: 'متاح للفرص الوظيفية',
  heroTargetRoles:
    'منفتح على وظائف المبتدئين في دعم تقنية المعلومات وعمليات NOC ودعم الشبكات والدعم السحابي وإدارة Linux.',
  heroScroll: 'مرر للأسفل',

  pixelStatementEyebrow: 'بيان المهندس',

  journeyTitle: 'مسيرتي المهنية',
  journeySubtitle: 'من الشغف إلى الخبرة',

  socialProofTitle: 'الاعتراف والإنجازات',
  socialProofSubtitle: 'الشهادات وإثبات الخبرة',
  socialProofCertifications: 'الشهادات',
  socialProofCertIntro: 'سبع شهادات صادرة من',
  socialProofCertLink: 'Networkat',
  socialProofCertFullSize: '— اضغط على أي شهادة لعرضها بالحجم الكامل.',
  socialProofKeyAchievements: 'أبرز الإنجازات',
  socialProofYearsExp: 'سنة ممارسة عملية',
  socialProofLabs: 'المعامل والمشاريع',
  socialProofHours: 'ساعات التعلم',
  socialProofTech: 'التقنيات',
  socialProofCerts: 'الاعتمادات والشهادات',
  socialProofViewCert: 'عرض',
  socialProofBadges: 'شارات الخبرة',
  socialProofRecommendations: 'توصيات',
  socialProofRecommendationsText: 'تأييد من الزملاء والعملاء على لينكدإن',

  coursesTitle: 'الدورات والتعلم المستمر',
  coursesSubtitle: 'دورات وتدريبات بشهادات أو إثبات إكمال في الشبكات وديف أوبس والتطوير المهني',
  coursesEmpty: 'لا توجد دورات في هذا التصنيف بعد.',
  filterAll: 'الكل',
  filterNetworking: 'الشبكات',
  filterDevOps: 'ديف أوبس',
  filterSoftSkills: 'المهارات الشخصية',
  filterProfessional: 'مهني',
  filterProductivity: 'الإنتاجية',
  filterTechnical: 'تقني وأنظمة',
  filterProfessionalDevelopment: 'التطوير المهني',
  filterAdditionalTraining: 'تدريب إضافي',
  viewCertificate: 'عرض الشهادة',
  credential: 'الرابط الرسمي',

  projectsTitle: 'دراسات الحالة',
  projectsSubtitle: 'مشاكل هندسية، المنهجية، والنتائج القابلة للقياس',
  realProjectLabel: 'معمل تطبيقي · مشروع بورتفوليو',
  caseStudyLabel: 'دراسة حالة',
  theChallenge: 'التحدي',
  theApproach: 'المنهجية',
  measurableOutcomes: 'نتائج قابلة للقياس',
  whatILearned: 'ماذا تعلمت',
  source: 'المصدر',
  complexity: 'التعقيد',

  skillsTitle: 'الخبرة التقنية',
  skillsSubtitle: 'مهارات طُورت عبر التطبيق العملي',
  verifiedSkill: 'مهارة مرتبطة باعتماد',

  contactTitle: 'لنبني شيئاً عظيماً',
  contactSubtitle: 'تواصل معي لمناقشة مشروعك القادم',
  contactName: 'الاسم',
  contactEmail: 'البريد الإلكتروني',
  contactMessage: 'أخبرني عن مشروعك...',
  contactSubmit: 'إرسال الرسالة',
  contactSending: 'جارٍ الإرسال...',
  contactSuccess: 'تم إرسال الرسالة! سأرد عليك قريباً.',
  contactError: 'حدث خطأ. حاول مرة أخرى أو راسلني بالبريد مباشرة.',
  contactOrEmail: 'أو راسلني مباشرة بالبريد',
  contactEmailLabel: 'البريد الإلكتروني',

  contactInfoTitle: 'معلومات التواصل',
  contactQuickProjects: 'عرض البورتفوليو',
  contactQuickTimeline: 'عرض المسيرة المهنية',
  contactQuickSkills: 'عرض المهارات',
  contactNamePlaceholder: 'الاسم الكامل',
  contactEmailPlaceholder: 'بريدك الإلكتروني',
  contactMessagePlaceholder: 'أخبرني عن مشروعك...',
  contactSuccessText: 'شكراً — استلمت رسالتك وسأرد خلال 24 ساعة.',
  contactErrorText: 'تعذّر إرسال الرسالة الآن. يمكنك المحاولة مجدداً أو مراسلتي مباشرة.',
  contactRetry: 'حاول مجدداً',
  contactDelivered: 'تُسلَّم مباشرة إلى بريدي · أرد خلال 24 ساعة',
  footerRights: 'جميع الحقوق محفوظة.',
  closeLightbox: 'إغلاق عارض الشهادة',
  scrollToTop: 'العودة للأعلى',

  heroEyebrow: 'دعم تقنية المعلومات · NOC · عمليات الشبكات',
  heroRole: 'دعم تقنية المعلومات · NOC · عمليات الشبكات',
  heroValueProposition:
    'دعم عمليات تقنية المعلومات والشبكات من خلال ممارسة عملية في استكشاف الأخطاء وCisco IOS ولينكس وDocker وشبكات المؤسسات.',
  heroSupportingText:
    'أكملت تدريبًا متخصصًا متوافقًا مع CCNA وCCNP وتعلمًا يركز على Azure AZ-104، مع ممارسة عملية في إدارة Linux وأتمتة الشبكات والحاويات وDevOps.',

  pixelLine1: 'شبكات تصمد.',
  pixelLine2: 'مسارات عمل تعمل.',
  pixelLine3: 'أنظمة لا تتوقف.',
  pixelWord1: 'ابني',
  pixelWord2: 'أمّن',
  pixelWord3: 'أتمت',
  pixelWord4: 'وسّع',

  journeyIntro:
    'من دراسة تقنية المعلومات إلى التخصص في شبكات المؤسسات والبنية السحابية. مسيرة مستمرة من التعلم والشهادات والخبرة العملية في بناء أنظمة آمنة وقابلة للتوسع.',
  milestone0Title: 'بكالوريوس تقنية المعلومات',
  milestone0Desc: 'التخرج من Future University بدرجة بكالوريوس في تقنية المعلومات',
  milestone0Details: 'التخرج من Future University في عام 2026 مع أساس في تقنية المعلومات والشبكات وإدارة الأنظمة.',
  milestone1Title: 'بداية التخصص في الشبكات',
  milestone1Desc: 'بدء مسار مركز للتعلم والشهادات في شبكات المؤسسات',
  milestone1Details: 'بدء كورس الشبكات من Networkat في فبراير 2025 وبناء معامل عملية في تصميم شبكات المؤسسات.',
  milestone2Title: 'إكمال تدريب متوافق مع Cisco CCNA',
  milestone2Desc: 'إكمال تدريب CCNA الشامل عبر منصة Networkat',
  milestone2Details: 'بناء أساس في الشبكات عبر دورات منظمة ومعامل عملية؛ هذا إكمال تدريب وليس ادعاء اجتياز امتحان Cisco.',
  milestone3Title: 'مسار تعلم CCNP وسحابة Azure',
  milestone3Desc: 'دراسة متقدمة لموضوعات CCNP وتعلم يركز على البنية التحتية في Azure',
  milestone3Details:
    'التقدم في موضوعات CCNP والبنية السحابية مع تعلم يركز على Azure AZ-104 وتطبيقات عملية في تصميم البنية التحتية.',
  milestone4Title: 'مهارات ديف أوبس والحاويات',
  milestone4Desc: 'بدء بناء مهارات Docker وديف أوبس الأساسية',
  milestone4Details:
    'بدء تعلم Docker وديف أوبس في 2026 عبر معامل عملية وتمارين في الحاويات.',
  milestone5Title: 'التعلم المستمر والتخصص',
  milestone5Desc: 'إكمال 13 دورة وتدريباً بشهادات أو إثبات إكمال ضمن مسارات تقنية ومهنية',
  milestone5Details:
    'مواصلة التعلم المنظم في 2026 عبر دورات وتدريبات من Packt وCoursera وIBM وKodeKloud وNetworkat وجهات متخصصة.',
  journeyNowTitle: 'الآن',
  journeyNowDesc:
    'تعميق الخبرة في Kubernetes، والاستعداد لشهادات سحابية متقدمة، واستكشاف حلول الحوسبة الطرفية لشبكات المؤسسات.',
  journeyNowKeyword1: 'Kubernetes',
  journeyNowKeyword2: 'السحابة المتقدمة',
  journeyNowKeyword3: 'الحوسبة الطرفية',
  journeyNowKeyword4: 'أتمتة الشبكات',
  journeyCTA: 'جاهز للتعاون في مشاريع شبكات المؤسسات أو البنية السحابية؟',

  dockerTitle: 'معمل Docker — تطبيق التصويت',
  dockerShortDesc:
    'نشر تطبيق تصويت مكوّن من خمس خدمات باستخدام Docker Compose، مع دمج Redis وPostgreSQL عبر شبكة Docker مشتركة.',
  dockerFullDesc:
    'معمل Docker عملي أُكمل بعد دورة Docker للمبتدئين. خمس خدمات تتواصل عبر شبكة Docker واحدة، باستخدام Redis للمعالجة عبر الطابور وPostgreSQL لحفظ البيانات.',
  dockerChallenge:
    'تشغيل عدة حاويات وضمان تواصلها الموثوق: اكتشاف الخدمات، والشبكات، والمتغيرات البيئية، ودورة حياة عامل الخلفية.',
  dockerApproach:
    'تعريف جميع الخدمات الخمس في ملف docker-compose.yml واحد، وربطها عبر شبكة bridge مشتركة، واستخدام docker logs لحل مشاكل تواصل الحاويات.',
  dockerApproachMethod: 'Docker Compose · إدارة الحاويات',
  dockerResult1Title: 'الحاويات',
  dockerResult1Desc: '5 خدمات على شبكة واحدة',
  dockerResult2Title: 'المراسلة',
  dockerResult2Desc: 'معالجة أصوات غير متزامنة عبر الطابور',
  dockerResult3Title: 'المهارات',
  dockerResult3Desc: 'الشبكات والمتغيرات البيئية واستكشاف الأخطاء عبر docker logs',
  dockerLesson1: 'تشغيل تطبيقات متعددة الحاويات واكتشاف أخطائها عبر docker logs',
  dockerLesson2: 'شبكات Docker: اكتشاف الخدمات بأسماء الحاويات',
  dockerLesson3: 'المتغيرات البيئية ودور عمال الخلفية',
  dockerDecision1: 'Redis كطابور رسائل بين تطبيق التصويت وعامل الخلفية',
  dockerDecision2: 'PostgreSQL كمصدر الحقيقة الوحيد للأصوات',
  dockerDecision3: 'ملف docker-compose.yml واحد لتعريف المنظومة كاملة',
  dockerDuration: 'أُكمل بعد دورة Docker',
  dockerMicroLabel: 'معمل تطبيقي حقيقي · مكتمل',

  enterpriseTitle: 'شبكة حرم المؤسسة — معمل CCNP ENCOR',
  enterpriseShortDesc:
    'تصميم وتنفيذ شبكة حرم مؤسسية من ثلاث طبقات باستخدام توجيه OSPF وتقسيم VLAN والتوجيه بين الشبكات وتكرارية بوابة HSRP.',
  enterpriseFullDesc:
    'معمل عملي على Cisco IOS مبني على مبادئ تصميم CCNP ENCOR. يستخدم طبقات Core وDistribution وAccess، وتوجيه OSPF داخل Area 0، والتوجيه بين الشبكات على طبقة Distribution، مع سويتشات Access منفصلة من الطبقة الثانية وروابط مزدوجة إلى سويتشات Distribution.',
  enterpriseChallenge:
    'تصميم شبكة تقضي على نقاط الفشل الفردية مع الحفاظ على كفاءة توجيه حركة المرور وسهولة الإدارة.',
  enterpriseApproach:
    'تنفيذ النموذج الهرمي باستخدام LACP EtherChannel في العمود الفقري، وHSRP على SVIs في طبقة Distribution، وOSPF Area 0 للتوجيه، و802.1Q trunks من ACCESS1 وACCESS2 إلى سويتشي Distribution.',
  enterpriseApproachMethod: 'النموذج الهرمي للشبكة · التكرارية والتوافر العالي',
  enterpriseResult1Title: 'توافر عالي',
  enterpriseResult1Desc: 'تكرارية بوابة HSRP وLACP EtherChannel وروابط مزدوجة من كل Access switch',
  enterpriseResult2Title: 'أمن الشبكة',
  enterpriseResult2Desc: 'عزل VLAN وPort Security وPortFast وBPDU Guard وإيقاف المنافذ غير المستخدمة',
  enterpriseResult3Title: 'توجيه ديناميكي',
  enterpriseResult3Desc: 'استخدام OSPF داخل Area 0 للربط والتقارب داخل الحرم',
  enterpriseLesson1: 'تصميم شبكات هرمية مقاومة للأعطال باستخدام أفضل ممارسات Cisco',
  enterpriseLesson2: 'تكوين توجيه Inter-VLAN وHSRP لتكرارية بوابة الخروج',
  enterpriseLesson3: 'تطبيق Port Security وPortFast وBPDU Guard وإدارة SSH وإيقاف المنافذ غير المستخدمة',
  enterpriseDecision1: 'تقسيم هيكل شركة Goraney Technologies (الموارد البشرية، المالية، التقنية، المبيعات)',
  enterpriseDecision2: 'تفعيل EtherChannel بين سويتشات Core لزيادة عرض النطاق الترددي للعمود الفقري',
  enterpriseDecision3: 'الإبقاء على Access switches كطبقة ثانية واستخدام Management VLAN 99 مع SSH',
  enterpriseDuration: 'معمل CCNP ENCOR عملي',
  enterpriseMicroLabel: 'CCNP ENCOR · معمل مؤسسات',

  achievement1: 'إكمال 13 دورة وتدريباً بشهادات أو إثبات إكمال ضمن مسارات تقنية ومهنية',
  achievement2: 'معملان موثقان في شبكات المؤسسات والتطبيقات المعتمدة على الحاويات',
  achievement3: 'سبع شهادات من Networkat في الشبكات والسحابة والأمن ولينكس',
  achievement4: 'أكملت تعلمًا يركز على البنية السحابية وAzure AZ-104',
  achievement5: 'بناء ممارسة عملية في Docker والحاويات وأساسيات ديف أوبس عبر المعامل',
  achievement6: 'ممارسة متطورة في تصميم شبكات المؤسسات والأمن والأتمتة',
  badge1Label: 'مهندس شبكات',
  badge2Label: 'مهندس سحابة',
  badge3Label: 'مهتم بديف أوبس',

  skillsIntro:
    'ممارسة عملية في شبكات المؤسسات والبنية السحابية وأساسيات ديف أوبس الحديثة عبر معامل وتعلم منظم.',
  skillsYrs: 'سنوات ممارسة',
  skillCat0Name: 'شبكات المؤسسات',
  skillCat0Desc: 'Cisco IOS وتدريب متوافق مع CCNA وCCNP وممارسة التوجيه وتصميم الشبكات وأساسيات الأمن.',
  skillCat1Name: 'البنية السحابية',
  skillCat1Desc: 'تعلم يركز على Azure وأساسيات السحابة وممارسة البنية التحتية.',
  skillCat2Name: 'الحاويات وديف أوبس',
  skillCat2Desc: 'Docker وDocker Compose وسير عمل ديف أوبس الأساسي للبنية الحديثة.',
  skillCat3Name: 'إدارة أنظمة لينكس',
  skillCat3Desc: 'خبرة لينكس عملية لإدارة الشبكات والبنية التحتية.',
  skillCat4Name: 'أتمتة الشبكات',
  skillCat4Desc: 'أدوات وممارسات الأتمتة لإدارة الشبكات ورفع الكفاءة.',
  skillCat5Name: 'التطوير والأدوات',
  skillCat5Desc: 'إدارة الإصدارات وأدوات التعاون وممارسات التطوير.',

  skillsSummaryCategories: 'التصنيفات',
  skillsSummaryTotal: 'إجمالي المهارات',
  skillsSummaryAvg: 'متوسط المستوى',
  skillsSummaryYears: 'سنوات الممارسة العملية',
}

export const dictionaries: Record<Locale, Dictionary> = { en, ar }

interface I18nValue {
  locale: Locale
  t: Dictionary
  setLocale: (l: Locale) => void
}

const I18nContext = createContext<I18nValue>({
  locale: 'en',
  t: en,
  setLocale: () => {},
})

export const useI18n = () => useContext(I18nContext)

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    return saved === 'ar' ? 'ar' : 'en'
  })

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // storage unavailable — ignore
    }
  }

  // apply dir + lang attributes for RTL support
  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  const value = React.useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
