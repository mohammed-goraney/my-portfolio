/**
 * All page copy, English and Arabic (Modern Standard Arabic).
 * Edit text here; components only read from this file.
 */
import type { Locale } from '../i18n'

export interface Cert {
  id: string
  name: string
  area: string
  lab: string
}

/** Certificate scans in /public, by certificate id. */
export const certImages: Record<string, string> = {
  ccna: '/images/Networkat/ccna-200-301.jpg',
  ccnp: '/images/Networkat/ccnp.jpg',
  mcsa: '/images/Networkat/mcsa.jpg',
  rh: '/images/Networkat/redhat-linux-admin.jpg',
  nse4: '/images/Networkat/fortigate-nse4.jpg',
  az: '/images/Networkat/azure-cloud-fundamentals.jpg',
  cyber: '/images/Networkat/cybersecurity.jpg',
}

export interface Tool {
  name: string
  short: string
  tag: string
  what: string
}

export interface Step {
  when: string
  title: string
  note: string
  done: boolean
}

export interface CaseStudy {
  challenge: string
  approach: string
  architecture: string
  decisions: string[]
  lessons: string[]
}

export interface SiteCopy {
  nav: { map: string; certs: string; labs: string; tools: string; contact: string; talk: string; lang: string }
  hero: {
    word: string
    chips: [string, string]
    open: string
    city: string
    tags: [string, string]
    line1: string[]
    line2: string
    body: string
    ctaLabs: string
    ctaCv: string
    photoAlt: string
  }
  map: { kicker: string; title: string; sub: string; hint: string; me: string; badge: string; view: string }
  certsSection: { kicker: string; title: string; sub: string; tabA: string; tabB: string; open: string; close: string; verify: string; issuer: string }
  certs: Cert[]
  labsSide: { kicker: string; name: string; meta: string }[]
  tools: { kicker: string; title: string; sub: string; hint: string; count: string; countSub: string; list: Tool[] }
  labs: {
    kicker: string
    title: string
    sub: string
    parts: { overview: string; topology: string; tryHsrp: string; tryVote: string; enlarge: string }
    facts: string[]
    campus: {
      kicker: string
      name: string
      fail: string
      restore: string
      topo: string
      topoMeta: string
      ok: string
      failed: string
      body: string
      ariaOk: string
      ariaFailed: string
    }
    vote: { kicker: string; name: string; a: string; b: string; voteA: string; voteB: string; body: string }
  }
  cases: {
    more: string
    less: string
    labels: { challenge: string; approach: string; architecture: string; decisions: string; lessons: string }
    campus: CaseStudy
    vote: CaseStudy
  }
  journey: { kicker: string; title: string; sub: string; steps: Step[] }
  contact: {
    title: string
    sub: string
    roles: string
    email: string
    form: { name: string; email: string; message: string; send: string; sending: string; ok: string; error: string }
  }
  footer: string
}

const en: SiteCopy = {
  nav: { map: 'Skills map', certs: 'Certificates', labs: 'Labs', tools: 'Toolkit', contact: 'Contact', talk: "Let's talk →", lang: 'عربي' },
  hero: {
    word: 'ENGINEER',
    chips: ['Cisco · OSPF · HSRP', 'Docker · Compose'],
    open: 'Open to work',
    city: 'Riyadh',
    tags: ['Network Engineer', '→ DevOps & Cloud'],
    line1: ['I', 'build', 'networks', 'that', 'stay', 'up.'],
    line2: "Now I'm learning to automate them.",
    body: 'Enterprise networks built in the lab, from VLANs and OSPF to gateway redundancy, and multi-container apps with Docker. 7 hands-on training certificates from Networkat, each backed by labs I built.',
    ctaLabs: 'See my labs →',
    ctaCv: 'Download CV',
    photoAlt: 'Mohammed Abdalla in a dark blazer, black and white',
  },
  map: {
    kicker: 'SKILLS MAP · 7 TRAININGS → 2 LABS',
    title: 'Where my skills come from,',
    sub: 'and where they go.',
    hint: 'Pick a certificate to see the lab behind it.',
    me: 'Mohammed',
    badge: 'NETWORKAT · HANDS-ON',
    view: 'View certificate',
  },
  certsSection: {
    kicker: 'CERTIFICATES',
    title: 'Every certificate,',
    sub: 'open to check.',
    tabA: 'Networkat · 7',
    tabB: 'Courses & training · 13',
    open: 'Open',
    close: 'Close',
    verify: 'Verify credential →',
    issuer: 'Networkat hands-on training',
  },
  certs: [
    { id: 'ccna', name: 'CCNA 200-301', area: 'NETWORKING', lab: 'Cisco IOS labs: VLANs, inter-VLAN routing, OSPF and switch security.' },
    { id: 'ccnp', name: 'CCNP', area: 'NETWORKING', lab: 'A three-tier campus for Goraney Technologies: OSPF, HSRP and LACP EtherChannel.' },
    { id: 'mcsa', name: 'MCSA', area: 'WINDOWS SERVER', lab: 'Active Directory, domain setup, DHCP and Group Policy.' },
    { id: 'rh', name: 'Red Hat Linux Admin', area: 'LINUX', lab: 'Hands-on RHCSA practice in Red Hat Linux administration.' },
    { id: 'nse4', name: 'FortiGate NSE4', area: 'SECURITY', lab: 'FortiGate firewall labs built and configured in VMware.' },
    { id: 'az', name: 'Azure Fundamentals', area: 'CLOUD', lab: '' },
    { id: 'cyber', name: 'Cybersecurity', area: 'SECURITY', lab: 'Foundations of network security.' },
  ],
  labsSide: [
    { kicker: 'LAB 01 · EVE-NG', name: 'Goraney Technologies campus', meta: 'OSPF · HSRP · LACP · 7 VLANs' },
    { kicker: 'LAB 02 · DOCKER', name: 'Example Voting App', meta: '5 containers · Redis · PostgreSQL' },
  ],
  tools: {
    kicker: 'TOOLKIT',
    title: 'My toolkit,',
    sub: 'from the rack to the container.',
    hint: 'Tap a tool to see what I did with it.',
    count: '9',
    countSub: 'tools. Each with a lab.',
    list: [
      { name: 'Cisco IOS', short: 'IOS', tag: 'NETWORKING', what: 'VLANs, OSPF, HSRP and EtherChannel in my campus lab.' },
      { name: 'EVE-NG', short: 'EVE', tag: 'LAB PLATFORM', what: 'Where I build and test the whole Goraney Technologies network.' },
      { name: 'Linux', short: 'LNX', tag: 'SYSTEMS', what: 'Everyday admin practice from the RHCSA track.' },
      { name: 'Red Hat', short: 'RH', tag: 'SYSTEMS', what: 'Hands-on RHCSA practice on Red Hat Linux.' },
      { name: 'Windows Server', short: 'WIN', tag: 'SYSTEMS', what: 'Active Directory, DHCP and Group Policy labs.' },
      { name: 'FortiGate', short: 'FGT', tag: 'SECURITY', what: 'Firewall labs I built and configured.' },
      { name: 'VMware', short: 'VMW', tag: 'VIRTUALIZATION', what: 'Runs my FortiGate and server labs.' },
      { name: 'Docker', short: 'DKR', tag: 'CONTAINERS', what: 'A five-container voting app with Compose.' },
      { name: 'Git', short: 'GIT', tag: 'VERSION CONTROL', what: 'Every lab documented on GitHub.' },
    ],
  },
  labs: {
    kicker: 'LABS · TRY THEM',
    title: "Don't read about my labs.",
    sub: 'Break one.',
    parts: { overview: 'Overview', topology: 'Topology', tryHsrp: 'Try it · HSRP failover', tryVote: 'Try it · Cast a vote', enlarge: 'Tap to enlarge' },
    facts: ['10 devices', '3 tiers', 'OSPF Area 0', 'HSRP', 'LACP', '7 VLANs'],
    campus: {
      kicker: 'LAB 01 · CCNP ENCOR · EVE-NG',
      name: 'Goraney Technologies campus',
      fail: 'Fail DIST 1',
      restore: 'Restore DIST 1',
      topo: 'See the full EVE-NG topology',
      topoMeta: '10 devices with their real interface names',
      ok: 'All links up. DIST 1 is the active gateway.',
      failed: 'HSRP failover: DIST 2 is the gateway now. Users stay online.',
      body: 'Three tiers, LACP between the cores, HSRP on distribution, dual uplinks from every access switch. 7 VLANs on OSPF Area 0.',
      ariaOk: 'Campus topology: edge, two cores, two distribution switches with HSRP, two access switches with dual uplinks.',
      ariaFailed: 'DIST 1 is down. HSRP moved the gateway to DIST 2 and both access switches stay online.',
    },
    vote: {
      kicker: 'LAB 02 · DOCKER COMPOSE',
      name: 'Example Voting App',
      a: 'Cats',
      b: 'Dogs',
      voteA: 'Vote Cats',
      voteB: 'Vote Dogs',
      body: 'Your vote travels the real path: vote app, Redis queue, worker, PostgreSQL, result app. One compose file, one network.',
    },
  },
  cases: {
    more: 'Read the full case study',
    less: 'Hide the case study',
    labels: { challenge: 'Challenge', approach: 'Approach', architecture: 'Architecture', decisions: 'Key decisions', lessons: 'What I learned' },
    campus: {
      challenge: 'Design a company network with no single point of failure that still routes traffic efficiently and stays easy to manage.',
      approach: 'Hierarchical model: LACP EtherChannel on the backbone, HSRP on the distribution SVIs, OSPF Area 0 for routing, and 802.1Q trunks from both access switches to both distribution switches.',
      architecture: 'ISP → Edge router → two L3 core switches (LACP) → DIST 1 / DIST 2 (HSRP, inter-VLAN routing) → ACCESS 1 / ACCESS 2 (dual uplinks)',
      decisions: [
        'Separate VLANs for Users, HR, Finance, IT, Sales and Servers, with management VLAN 99 and native VLAN 999.',
        'EtherChannel between the cores to add backbone bandwidth and survive a link failure.',
        'Access switches kept Layer 2, managed over SSH on their own VLAN.',
      ],
      lessons: [
        'Building fault-tolerant networks with Cisco best practices.',
        'Inter-VLAN routing and HSRP for gateway redundancy.',
        'Access-layer security: Port Security, PortFast, BPDU Guard and shutting unused ports.',
      ],
    },
    vote: {
      challenge: 'Make five containers find and talk to each other reliably: service discovery, networking, environment variables and a background worker.',
      approach: 'All five services in one docker-compose.yml on a shared network, with docker logs to trace problems between containers.',
      architecture: 'Vote app → Redis (queue) → Worker → PostgreSQL → Result app',
      decisions: [
        'Redis as the queue between the vote app and the worker.',
        'PostgreSQL as the single source of truth for votes.',
        'One compose file to define and start the whole stack.',
      ],
      lessons: [
        'Running and debugging multi-container apps with docker logs.',
        'Docker networking: finding services by container name.',
        'Environment variables and the role of background workers.',
      ],
    },
  },
  journey: {
    kicker: 'JOURNEY',
    title: 'Where I am,',
    sub: "and what's next.",
    steps: [
      { when: '2025 · DONE', title: 'Networking', note: 'CCNA and CCNP training, campus lab', done: true },
      { when: '2026 · DONE', title: 'BSc in IT', note: 'Future University', done: true },
      { when: '2026 · DONE', title: 'Docker', note: 'Multi-container voting app', done: true },
      { when: 'NEXT', title: 'CI/CD', note: 'Automating build and deploy', done: false },
      { when: 'LATER', title: 'Kubernetes', note: 'Running containers at scale', done: false },
    ],
  },
  contact: {
    title: 'Need a network that stays up?',
    sub: "Let's talk.",
    roles: 'Open to junior Network, NOC and Cloud Support roles in Saudi Arabia.',
    email: 'Email me',
    form: {
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Thanks, your message is on its way.',
      error: 'That did not go through. Please email me instead.',
    },
  },
  footer: 'Mohammed Abdalla',
}

const ar: SiteCopy = {
  nav: { map: 'خريطة المهارات', certs: 'الشهادات', labs: 'اللابات', tools: 'الأدوات', contact: 'تواصل', talk: 'لنتحدث ←', lang: 'English' },
  hero: {
    word: 'مهندس',
    chips: ['Cisco · OSPF · HSRP', 'Docker · Compose'],
    open: 'متاح للعمل',
    city: 'الرياض',
    tags: ['مهندس شبكات', '← DevOps والسحابة'],
    line1: ['أبني', 'شبكات', 'لا', 'تتوقف،'],
    line2: 'وأتعلم الآن كيف أؤتمتها.',
    body: 'أصمم شبكات مؤسسات في بيئة لاب، من VLANs وOSPF إلى تكرار البوابات (HSRP)، وأشغّل تطبيقات متعددة الحاويات بـ Docker. 7 شهادات تدريب عملي من Networkat، طبّقت كل واحدة منها بلابات بنيتها بنفسي.',
    ctaLabs: 'شاهد لاباتي',
    ctaCv: 'السيرة الذاتية',
    photoAlt: 'محمد عبدالله بسترة داكنة، بالأبيض والأسود',
  },
  map: {
    kicker: 'خريطة المهارات · 7 تدريبات ← لابان',
    title: 'من أين جاءت مهاراتي،',
    sub: 'وإلى أين تذهب.',
    hint: 'اختر شهادة لترى اللاب الذي بنيته عليها.',
    me: 'محمد',
    badge: 'NETWORKAT · تدريب عملي',
    view: 'عرض الشهادة',
  },
  certsSection: {
    kicker: 'الشهادات',
    title: 'كل شهاداتي،',
    sub: 'متاحة للاطلاع.',
    tabA: 'Networkat · 7',
    tabB: 'دورات وتدريبات · 13',
    open: 'عرض',
    close: 'إغلاق',
    verify: 'التحقق من الشهادة ←',
    issuer: 'تدريب عملي من Networkat',
  },
  certs: [
    { id: 'ccna', name: 'CCNA 200-301', area: 'الشبكات', lab: 'لابات عملية على Cisco IOS: VLANs والتوجيه بين الشبكات الافتراضية وOSPF وتأمين المحولات.' },
    { id: 'ccnp', name: 'CCNP', area: 'الشبكات', lab: 'بنيت لاب شبكة مؤسسية ثلاثية الطبقات لشركة Goraney Technologies باستخدام OSPF وHSRP وLACP EtherChannel.' },
    { id: 'mcsa', name: 'MCSA', area: 'Windows Server', lab: 'لابات Windows Server: Active Directory وإعداد النطاق وDHCP وسياسات المجموعة (Group Policy).' },
    { id: 'rh', name: 'Red Hat Linux Admin', area: 'Linux', lab: 'تدريب عملي على مهارات RHCSA في إدارة أنظمة Red Hat Linux.' },
    { id: 'nse4', name: 'FortiGate NSE4', area: 'الأمن', lab: 'بنيت لابات جدار الحماية FortiGate وهيّأتها على بيئة VMware.' },
    { id: 'az', name: 'Azure Fundamentals', area: 'السحابة', lab: '' },
    { id: 'cyber', name: 'Cybersecurity', area: 'الأمن', lab: 'أساسيات أمن الشبكات.' },
  ],
  labsSide: [
    { kicker: 'اللاب 01 · EVE-NG', name: 'شبكة Goraney Technologies', meta: 'OSPF · HSRP · LACP · 7 VLANs' },
    { kicker: 'اللاب 02 · DOCKER', name: 'تطبيق التصويت', meta: '5 حاويات · Redis · PostgreSQL' },
  ],
  tools: {
    kicker: 'الأدوات',
    title: 'أدواتي،',
    sub: 'من الخادم إلى الحاوية.',
    hint: 'اضغط على أداة لترى ما عملته بها.',
    count: '9',
    countSub: 'أدوات، لكل منها لاب.',
    list: [
      { name: 'Cisco IOS', short: 'IOS', tag: 'الشبكات', what: 'VLANs وOSPF وHSRP وEtherChannel في لاب الشبكة المؤسسية.' },
      { name: 'EVE-NG', short: 'EVE', tag: 'منصة اللاب', what: 'المنصة التي أبني عليها شبكة Goraney Technologies كاملة وأختبرها.' },
      { name: 'Linux', short: 'LNX', tag: 'الأنظمة', what: 'ممارسة يومية لإدارة الأنظمة ضمن مسار RHCSA.' },
      { name: 'Red Hat', short: 'RH', tag: 'الأنظمة', what: 'تدريب عملي على مهارات RHCSA على Red Hat Linux.' },
      { name: 'Windows Server', short: 'WIN', tag: 'الأنظمة', what: 'لابات Active Directory وDHCP وسياسات المجموعة.' },
      { name: 'FortiGate', short: 'FGT', tag: 'الأمن', what: 'لابات جدار حماية بنيتها وهيّأتها بنفسي.' },
      { name: 'VMware', short: 'VMW', tag: 'المحاكاة الافتراضية', what: 'البيئة التي تعمل عليها لابات FortiGate والخوادم.' },
      { name: 'Docker', short: 'DKR', tag: 'الحاويات', what: 'تطبيق تصويت من خمس حاويات باستخدام Compose.' },
      { name: 'Git', short: 'GIT', tag: 'إدارة الإصدارات', what: 'كل لاب موثّق على GitHub.' },
    ],
  },
  labs: {
    kicker: 'اللابات · جرّبها',
    title: 'لا تقرأ عن لاباتي،',
    sub: 'جرّب أن تُعطّل واحدًا.',
    parts: { overview: 'نظرة عامة', topology: 'مخطط الشبكة', tryHsrp: 'جرّبه · تبديل HSRP', tryVote: 'جرّبه · أدلِ بصوتك', enlarge: 'اضغط للتكبير' },
    facts: ['10 أجهزة', '3 طبقات', 'OSPF Area 0', 'HSRP', 'LACP', '7 VLANs'],
    campus: {
      kicker: 'اللاب 01 · CCNP ENCOR · EVE-NG',
      name: 'شبكة Goraney Technologies',
      fail: 'عطّل DIST 1',
      restore: 'أعد تشغيل DIST 1',
      topo: 'اعرض مخطط الشبكة الكامل في EVE-NG',
      topoMeta: '10 أجهزة بأسماء منافذها الحقيقية',
      ok: 'كل الوصلات تعمل، وDIST 1 هو البوابة النشطة.',
      failed: 'انتقلت البوابة تلقائيًا إلى DIST 2 عبر HSRP، وبقي المستخدمون متصلين.',
      body: 'ثلاث طبقات، وLACP بين المحوّلين الرئيسيين، وHSRP على طبقة التوزيع، ووصلتان من كل محوّل وصول. 7 شبكات VLAN على OSPF Area 0.',
      ariaOk: 'مخطط الشبكة: موجّه طرفي ومحوّلان رئيسيان ومحوّلا توزيع بـ HSRP ومحوّلا وصول بوصلات مزدوجة.',
      ariaFailed: 'تعطّل DIST 1، فنقل HSRP البوابة إلى DIST 2 وبقي المستخدمون متصلين.',
    },
    vote: {
      kicker: 'اللاب 02 · DOCKER COMPOSE',
      name: 'تطبيق التصويت',
      a: 'قطط',
      b: 'كلاب',
      voteA: 'صوّت للقطط',
      voteB: 'صوّت للكلاب',
      body: 'يمر صوتك بالمسار الحقيقي: تطبيق التصويت، ثم طابور Redis، ثم العامل، ثم PostgreSQL، ثم تطبيق النتائج. ملف Compose واحد وشبكة واحدة.',
    },
  },
  cases: {
    more: 'اقرأ دراسة الحالة كاملة',
    less: 'إخفاء دراسة الحالة',
    labels: { challenge: 'التحدي', approach: 'المنهج', architecture: 'البنية', decisions: 'القرارات الأساسية', lessons: 'ما تعلّمته' },
    campus: {
      challenge: 'تصميم شبكة لشركة بلا نقطة فشل واحدة، مع توجيه فعّال لحركة البيانات وسهولة في الإدارة.',
      approach: 'النموذج الهرمي: LACP EtherChannel في العمود الفقري، وHSRP على واجهات SVI في طبقة التوزيع، وOSPF Area 0 للتوجيه، ووصلات 802.1Q من محوّلي الوصول إلى محوّلي التوزيع كليهما.',
      architecture: 'مزوّد الخدمة ← الموجّه الطرفي ← محوّلان رئيسيان من الطبقة الثالثة (LACP) ← DIST 1 / DIST 2 (HSRP والتوجيه بين الشبكات الافتراضية) ← ACCESS 1 / ACCESS 2 (وصلات مزدوجة)',
      decisions: [
        'شبكات VLAN منفصلة للمستخدمين والموارد البشرية والمالية وتقنية المعلومات والمبيعات والخوادم، مع VLAN 99 للإدارة وVLAN 999 كشبكة أصلية.',
        'EtherChannel بين المحوّلين الرئيسيين لزيادة سعة العمود الفقري وتحمّل تعطّل وصلة.',
        'إبقاء محوّلات الوصول في الطبقة الثانية، وإدارتها عبر SSH على شبكتها الخاصة.',
      ],
      lessons: [
        'بناء شبكات تتحمّل الأعطال وفق أفضل ممارسات Cisco.',
        'التوجيه بين الشبكات الافتراضية وHSRP لتكرار البوابة.',
        'تأمين طبقة الوصول: Port Security وPortFast وBPDU Guard وإغلاق المنافذ غير المستخدمة.',
      ],
    },
    vote: {
      challenge: 'جعل خمس حاويات تتعرّف على بعضها وتتواصل بثبات: اكتشاف الخدمات والشبكات ومتغيرات البيئة والعامل الخلفي.',
      approach: 'الخدمات الخمس في ملف docker-compose.yml واحد على شبكة مشتركة، مع docker logs لتتبّع المشكلات بين الحاويات.',
      architecture: 'تطبيق التصويت ← Redis (طابور) ← العامل ← PostgreSQL ← تطبيق النتائج',
      decisions: [
        'Redis طابورًا بين تطبيق التصويت والعامل.',
        'PostgreSQL مصدرًا وحيدًا للأصوات.',
        'ملف Compose واحد لتعريف المنظومة كاملة وتشغيلها.',
      ],
      lessons: [
        'تشغيل التطبيقات متعددة الحاويات وتتبّع أخطائها بـ docker logs.',
        'شبكات Docker: الوصول إلى الخدمات باسم الحاوية.',
        'متغيرات البيئة ودور العامل الخلفي.',
      ],
    },
  },
  journey: {
    kicker: 'الرحلة',
    title: 'أين أنا الآن،',
    sub: 'وما التالي.',
    steps: [
      { when: '2025 · أُنجز', title: 'الشبكات', note: 'تدريب CCNA وCCNP ولاب الشبكة المؤسسية', done: true },
      { when: '2026 · أُنجز', title: 'بكالوريوس تقنية المعلومات', note: 'جامعة المستقبل', done: true },
      { when: '2026 · أُنجز', title: 'Docker', note: 'تطبيق تصويت متعدد الحاويات', done: true },
      { when: 'التالي', title: 'CI/CD', note: 'أتمتة البناء والنشر', done: false },
      { when: 'لاحقًا', title: 'Kubernetes', note: 'تشغيل الحاويات على نطاق واسع', done: false },
    ],
  },
  contact: {
    title: 'تحتاج شبكة لا تتوقف؟',
    sub: 'لنتحدث.',
    roles: 'متاح للوظائف المبتدئة في الشبكات ومراكز عمليات الشبكات (NOC) والدعم السحابي في المملكة العربية السعودية.',
    email: 'راسلني',
    form: {
      name: 'اسمك',
      email: 'بريدك الإلكتروني',
      message: 'رسالتك',
      send: 'أرسل الرسالة',
      sending: 'جارٍ الإرسال…',
      ok: 'شكرًا، رسالتك في الطريق.',
      error: 'لم تصل الرسالة. راسلني عبر البريد مباشرة.',
    },
  },
  footer: 'محمد عبدالله',
}

export const siteCopy: Record<Locale, SiteCopy> = { en, ar }

export const links = {
  email: 'moha.gora.app123@gmail.com',
  linkedin: 'https://linkedin.com/in/mohammed-abdalla-it',
  github: 'https://github.com/mohammed-goraney',
  cv: '/MohammedAbdallaCVFull.pdf',
  campusRepo: 'https://github.com/mohammed-goraney/ccnp-enterprise-campus-network-lab',
  votingRepo: 'https://github.com/mohammed-goraney/docker-example-voting-app-lab',
}
