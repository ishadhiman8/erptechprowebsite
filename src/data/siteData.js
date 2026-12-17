export const COMPANY = {
  name: 'ERP Tech Pro',
  fullName: 'ERP Tech Pro',
  tagline: 'Where Imagination Meets Innovation',
  domain: 'www.gurudesi.com',
  website: 'https://www.gurudesi.com',
  sourceWebsite: 'https://erptechpro.com',
  email: 'info@erptechpro.com',
  supportEmail: 'support@erptechpro.com',
  phone: '+91 7599020021',
  phoneSecondary: '+91 8791551455',
  whatsapp: 'https://wa.me/917599020021',
  founded: 2024,
  socials: {
    facebook: 'https://www.facebook.com/61580941010197/',
    instagram: 'https://www.instagram.com/erptechproofficial',
    youtube: 'https://youtube.com/@erptechpro',
  },
  offices: [
    {
      city: 'Roorkee',
      country: 'Uttarakhand, India',
      role: 'Head Office',
      address: 'Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667',
      timezone: 'IST (UTC+5:30)',
      phone: '+91 7599020021',
    },
    {
      city: 'Saharanpur',
      country: 'Uttar Pradesh, India',
      role: 'Corporate Office',
      address: 'Talwar Complex, Near Vijay Talkies, Saharanpur, Uttar Pradesh - 247001',
      timezone: 'IST (UTC+5:30)',
      phone: '+91 8791551455',
    },
  ],
};

export const TRUSTED_BRANDS = [
  'SRLMIC School',
  'DG Infotech India',
  'TallySRE',
  'FutureByte Institute',
  'Elite Code Academy',
  'BrightStar Academy',
  'Vidya Infocom',
  'Prerna Education',
  'NCBE Institute',
  'RCIUP',
  'AOneCarBazar',
];

export const STATS = [
  {
    value: 50,
    suffix: '+',
    label: 'Websites & Apps Built',
    sublabel: 'Schools, institutes & firms',
  },
  {
    value: 99,
    suffix: '%',
    label: 'Client Satisfaction',
    sublabel: 'Support & timely delivery',
  },
  {
    value: 4,
    suffix: '',
    label: 'Core Digital Services',
    sublabel: 'Web, Software, SEO & Apps',
  },
  {
    value: 10,
    suffix: '+',
    label: 'In-House Specialists',
    sublabel: 'Devs, designers & SEO',
  },
];

export const SERVICES = [
  {
    id: 'website-design',
    title: 'Website Design',
    image: '/images/service-web-design.jpg',
    shortDesc:
      'Custom, mobile-responsive, and visually striking websites built with fast loading speeds, intuitive UI/UX, and conversion-focused layouts.',
    fullDesc:
      'Custom, mobile-responsive, and visually striking website design solutions engineered for businesses, schools, institutes, and startups. Every website features clean UI/UX, fast loading performance, responsive layouts across all devices, and conversion-focused enquiry workflows.',
    icon: 'Globe',
    badge: 'Design & UI/UX',
    timeline: '5–10 Days',
    metric: 'Mobile-First & Fast',
    deliverables: [
      'Custom responsive design for desktop, tablet & mobile',
      'Clean UI/UX architecture & brand-aligned visual identity',
      'Fast page loading & semantic HTML5/CSS3 markup',
      'Enquiry forms, notice boards & WhatsApp chat link',
    ],
    tech: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Figma'],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    image: '/images/service-software-dev.jpg',
    shortDesc:
      'Custom software engineering building scalable business platforms, enterprise systems, cloud databases, and workflow automation.',
    fullDesc:
      'Custom software development services building scalable enterprise applications, cloud-based management systems, desktop & web business tools, and automated workflows tailored to your exact operational requirements.',
    icon: 'Cpu',
    badge: 'Custom Software',
    timeline: '4–12 Weeks',
    metric: 'Tailored Automation',
    deliverables: [
      'Custom enterprise & business management software',
      'Scalable cloud databases & RESTful backend APIs',
      'Role-based dashboards & automated operational reports',
      'Legacy system modernization, testing & ongoing support',
    ],
    tech: ['Node.js', 'Java', 'PHP & Laravel', 'MySQL', 'Cloud'],
  },
  {
    id: 'website-seo',
    title: 'Website SEO',
    image: '/images/service-website-seo.jpg',
    shortDesc:
      'Data-driven search engine optimization designed to rank on Google Page 1, grow organic traffic, and generate high-intent leads.',
    fullDesc:
      'Data-driven Website SEO services engineered to dominate Google Page 1 search results, boost organic traffic, capture high-intent regional and national buyers, and generate continuous commercial and admission leads.',
    icon: 'TrendingUp',
    badge: 'Google Ranking',
    timeline: 'Ongoing / Monthly',
    metric: 'Google Page-1 Focus',
    deliverables: [
      'Comprehensive technical & on-page SEO audits',
      'JSON-LD schema markup & Core Web Vitals tuning',
      'Local SEO & Google Business Profile optimization',
      'Keyword strategy & organic lead conversion tracking',
    ],
    tech: ['Technical SEO', 'Google Search Console', 'GA4', 'Schema.org'],
  },
  {
    id: 'application-development',
    title: 'Application Development',
    image: '/images/service-app-dev.jpg',
    shortDesc:
      'Custom web application engineering and Android & iOS mobile apps built for fast performance, secure cloud APIs, and smooth UX.',
    fullDesc:
      'Full-cycle Application Development covering interactive cloud web applications and cross-platform Android & iOS mobile apps—designed with fast performance, secure cloud APIs, push notifications, and intuitive user experiences.',
    icon: 'Smartphone',
    badge: 'Web & Mobile Apps',
    timeline: '4–10 Weeks',
    metric: 'Android, iOS & Web',
    deliverables: [
      'Cross-platform Android & iOS mobile applications',
      'Interactive cloud web applications & client portals',
      'Secure authentication, cloud sync & push notifications',
      'Google Play & Apple App Store release support',
    ],
    tech: ['React Native', 'Flutter', 'Android Studio', 'Firebase', 'React.js'],
  },
];

export const PROJECTS = [
  {
    id: 'srlmic-school-website',
    number: '01',
    title: 'SRL Memorial Inter College Website',
    client: 'srlmic.com',
    liveUrl: 'https://srlmic.com/',
    category: 'School Websites',
    year: '2026',
    image: '/images/project-srl.jpg',
    headlineMetric: 'Online Admission & News Ticker',
    secondaryMetric: 'Nursery to Class 12th',
    summary:
      'Official website for SRL Memorial Inter College, Karamaha featuring online admissions, live latest news ticker, teachers directory, gallery, and NCERT academics.',
    challenge:
      'The institution needed a centralized digital presence where parents and students could explore Nursery to Class 12th academics, read announcements, and apply online.',
    solution:
      'ERP Tech Pro designed and launched a clean, fast-loading responsive school portal with a live news ticker, online admission workflow, faculty section, gallery, and technical Website SEO.',
    tech: ['Website Design', 'Online Admission', 'Latest News UI', 'Website SEO'],
    mockupType: 'mobile',
    featured: true,
  },
  {
    id: 'dginfotech-business-platform',
    number: '02',
    title: 'DG Infotech Website Design & IT Agency',
    client: 'dginfotechindia.com',
    liveUrl: 'https://dginfotechindia.com/',
    category: 'Business Websites',
    year: '2026',
    image: '/images/project-dg-infotech.jpg',
    headlineMetric: 'Brand Trust & Lead Capture',
    secondaryMetric: 'Modern Agency UI',
    summary:
      'Corporate agency website built for DG Infotech in Saharanpur showcasing Website Design, Custom Software, Portfolio showcases, FAQ, and direct Let’s Chat onboarding.',
    challenge:
      'Needed an engaging corporate web presence capable of presenting technology services clearly and converting regional business visitors into leads.',
    solution:
      'We built a crisp hero-driven business website with clear service navigation, fast mobile rendering, portfolio highlights, and high-visibility enquiry buttons.',
    tech: ['Website Design', 'Software Development', 'Lead Capture', 'Website SEO'],
    mockupType: 'fintech',
    featured: true,
  },
  {
    id: 'aonecarbazar-portal',
    number: '03',
    title: 'A One CarBazaar Auto Dealership Portal',
    client: 'aonecarbazar.com',
    liveUrl: 'https://aonecarbazar.com/',
    category: 'Business Websites',
    year: '2025',
    image: '/images/project-aonecarbazar.jpg',
    headlineMetric: '500+ Cars Sold • EMI Calculator',
    secondaryMetric: 'Chhutmalpur Showroom',
    summary:
      'Pre-owned car dealership website featuring certified vehicle showcases, interactive EMI Calculator, happy client reviews gallery, finance info, and WhatsApp enquiries.',
    challenge:
      'Car buyers needed a trustworthy mobile experience to browse verified pre-owned vehicles, check EMI estimates, and connect with the Chhutmalpur showroom instantly.',
    solution:
      'Delivered a dark-luxe responsive showroom showcase integrated with an EMI Calculator, multi-language selector, trust stats, and Google-friendly Website SEO.',
    tech: ['Website Design', 'Application Development', 'EMI Calculator', 'Website SEO'],
    mockupType: 'ecommerce',
    featured: true,
  },
  {
    id: 'futurebyte-institute',
    number: '04',
    title: 'Future Byte Computer Institute Website',
    client: 'futurebyteinstitute.com',
    liveUrl: 'https://futurebyteinstitute.com/',
    category: 'Education Portals',
    year: '2025',
    image: '/images/project-futurebyte.jpg',
    headlineMetric: 'Enroll Now & Online Admission',
    secondaryMetric: 'Course & Events Portal',
    summary:
      'Responsive education portal for Future Byte Computer Institute featuring technical courses, faculty profiles, campus photo gallery, online admissions, news, and events.',
    challenge:
      'The institute needed fast, well-structured web pages organized to guide prospective students through courses and convert local search traffic into admissions.',
    solution:
      'ERP Tech Pro engineered a clean, mobile-first institute site paired with online admission workflows, latest campus announcements, and technical Website SEO.',
    tech: ['Website Design', 'Online Admission', 'Course Showcase', 'Website SEO'],
    mockupType: 'design',
    featured: true,
  },
  {
    id: 'tallysre-business-web',
    number: '05',
    title: 'DG Infotech — TallyPrime & GST Solutions',
    client: 'tallysre.com',
    liveUrl: 'https://tallysre.com/',
    category: 'Business Websites',
    year: '2025',
    image: '/images/project-tallysre.jpg',
    headlineMetric: 'GST, TallyPrime & Software Hub',
    secondaryMetric: 'Saharanpur Corporate Office',
    summary:
      'Dedicated business software portal for TallyPrime, GST compliance, GIS services, free trial signups, product downloads, FAQ, and direct Saharanpur support.',
    challenge:
      'Required clear software solution positioning, trial/download conversion paths, and local search visibility across Saharanpur and nearby commercial hubs.',
    solution:
      'Built an authoritative corporate website with product dropdowns, Free Trial & Download CTAs, WhatsApp support triggers, and fast SEO-structured pages.',
    tech: ['Website Design', 'Software Development', 'Free Trial UI', 'Website SEO'],
    mockupType: 'erp',
    featured: false,
  },
  {
    id: 'computer-institute-erp-portal',
    number: '06',
    title: 'Multi-Login Computer Institute Portal',
    client: 'computerinstitute.erptechpro.in',
    liveUrl: 'https://computerinstitute.erptechpro.in/',
    category: 'Education Portals',
    year: '2025',
    image: '/images/project-institute-portal.jpg',
    headlineMetric: 'Admin, Centre, Staff & Student Roles',
    secondaryMetric: 'Franchise & Student Zone',
    summary:
      'Role-based computer institute web portal featuring dedicated Admin Login, Centre Login, Staff Login, Student Login, Student Zone, Franchise enquiry, and course directory.',
    challenge:
      'Computer training centres needed a turnkey software and web application uniting student portals, franchise operations, and multi-role logins under one roof.',
    solution:
      'Engineered an interactive web application with four separate login dashboards, downloadable notifications, gallery modules, and SEO-ready course pages.',
    tech: ['Software Development', 'Application Development', 'Multi-Role Login', 'Website SEO'],
    mockupType: 'design',
    featured: false,
  },
  {
    id: 'elitecode-academy-portal',
    number: '07',
    title: 'Elite Code Computer Academy',
    client: 'elitecodeacademy.in',
    liveUrl: 'https://www.elitecodeacademy.in/',
    category: 'Education Portals',
    year: '2025',
    image: '/images/project-elitecode.jpg',
    headlineMetric: '500+ Students • 95% Success Rate',
    secondaryMetric: 'Student Login & Apply Now',
    summary:
      'Modern computer academy website for Biharigarh, Saharanpur highlighting 15+ courses (ADCA, DCA, CCC, Web Development, Python, AI & ML), Student Login, and online forms.',
    challenge:
      'Students needed an intuitive mobile experience to inspect computer courses, verify academy outcomes, access Student Login, and apply online effortlessly.',
    solution:
      'Delivered a vibrant responsive education website featuring clear course tracks, live stats, Student Login portal, and local Google search optimization.',
    tech: ['Website Design', 'Application Development', 'Student Login', 'Website SEO'],
    mockupType: 'marketplace',
    featured: false,
  },
  {
    id: 'brightstar-academy-site',
    number: '08',
    title: 'Bright Star Academy School Website',
    client: 'brightstaracademy.in',
    liveUrl: 'https://www.brightstaracademy.in/',
    category: 'School Websites',
    year: '2025',
    image: '/images/project-brightstar.jpg',
    headlineMetric: 'Admissions Pre-P to Class 8th',
    secondaryMetric: 'Student Login & Smart Gallery',
    summary:
      'Responsive English-medium school website for Aithal Buzurg featuring Pre-Primary to Class 8th admissions, Student Login portal, campus gallery, news, and WhatsApp chat.',
    challenge:
      'Parents needed quick mobile access to admissions updates, academic highlights, notices, and school login portals.',
    solution:
      'Designed an airy, modern school website highlighting 10+ years of excellence, admission CTAs, interactive campus gallery, and technical Website SEO.',
    tech: ['Website Design', 'Software Development', 'Student Login', 'Website SEO'],
    mockupType: 'mobile',
    featured: false,
  },
  {
    id: 'vidyainfocom-portfolio',
    number: '09',
    title: 'Vidya Infocom Computer Center',
    client: 'vidyainfocom.in',
    liveUrl: 'https://vidyainfocom.in/',
    category: 'Education Portals',
    year: '2024',
    image: '/images/project-vidyainfocom.jpg',
    headlineMetric: 'Certificate Verification & Enroll',
    secondaryMetric: 'Top Performers Showcase',
    summary:
      'Full-featured institute website for Vidya Infocom in Kairana, Shamli offering course listings, Top Performers showcase, Certificate Verification, Student Login, and Exam Alerts.',
    challenge:
      'Needed a credible digital platform with live practical exam notifications, student certificate verification, and quick mobile contact actions.',
    solution:
      'Crafted a clean, responsive portal featuring a top notification ticker, certificate verification tools, floating Call/Review/Email dock, and Website SEO.',
    tech: ['Website Design', 'Software Development', 'Verification Tool', 'Website SEO'],
    mockupType: 'fintech',
    featured: false,
  },
  {
    id: 'ncbe-institute-website',
    number: '10',
    title: 'National Computer Board of Education (NCBE)',
    client: 'ncbe.in',
    liveUrl: 'https://ncbe.in/',
    category: 'Education Portals',
    year: '2024',
    image: '/images/project-ncbe.jpg',
    headlineMetric: 'ISO 9001:2015 Verified Board',
    secondaryMetric: 'Franchise & Student Zone',
    summary:
      'Official digital board portal for NCBE (ESTD 2016) featuring ISO-certified credentials, Student Zone, Centre Franchise network, downloadable notifications, and 4 role logins.',
    challenge:
      'Required an authoritative national board portal capable of managing Franchise enquiries, Student Zone lookups, and Admin/Centre/Staff logins.',
    solution:
      'Built a high-visibility educational web application with unified navigation for Students and Franchise Partners, backed by clean database workflows.',
    tech: ['Website Design', 'Software Development', 'Franchise Portal', 'Website SEO'],
    mockupType: 'erp',
    featured: false,
  },
  {
    id: 'rciup-coaching-website',
    number: '11',
    title: 'Rudrakshi Computer Institute (RCI)',
    client: 'rciup.in',
    liveUrl: 'https://rciup.in/',
    category: 'Education Portals',
    year: '2024',
    image: '/images/project-rciup.jpg',
    headlineMetric: 'Student Login & Online Exam',
    secondaryMetric: 'ISO, MSME & NIELIT Portal',
    summary:
      'Comprehensive training institute portal for Rudrakshi Computer Institute featuring Online Exam system, Student Login, Franchise Zone, PGDCA/ADCA/Python courses, and Apply for Job.',
    challenge:
      'Needed a feature-rich coaching platform combining online exams, extensive course catalogs, student login, and instant WhatsApp enquiries.',
    solution:
      'Delivered a fast, responsive portal supporting PGDCA, ADCA, O Level, Tally & Python courses with live Online Exam and Student Login flows.',
    tech: ['Website Design', 'Application Development', 'Online Exam UI', 'Website SEO'],
    mockupType: 'marketplace',
    featured: false,
  },
];

export const CORE_TECH_GRID = [
  { name: 'HTML5', role: 'Frontend' },
  { name: 'CSS3', role: 'Frontend' },
  { name: 'JavaScript', role: 'Frontend' },
  { name: 'React.js', role: 'Frontend' },
  { name: 'Tailwind CSS', role: 'Frontend' },
  { name: 'Bootstrap', role: 'Frontend' },
  { name: 'Java', role: 'Languages & DB' },
  { name: 'MySQL', role: 'Languages & DB' },
  { name: 'Git', role: 'Tools & Systems' },
  { name: 'GitHub', role: 'Tools & Systems' },
];

export const TECH_STACKS = [
  {
    id: 'website-design',
    label: 'Website Design',
    tagline: 'Responsive, fast-loading websites and intuitive UI/UX design',
    items: [
      { name: 'HTML5', role: 'Website Design', level: 'Core' },
      { name: 'CSS3', role: 'Website Design', level: 'Core' },
      { name: 'JavaScript', role: 'Website Design', level: 'Core' },
      { name: 'React.js', role: 'Website Design', level: 'Core' },
      { name: 'Tailwind CSS', role: 'Website Design', level: 'Core' },
    ],
  },
  {
    id: 'software-development',
    label: 'Software Development',
    tagline: 'Reliable backend software systems, databases, and enterprise APIs',
    items: [
      { name: 'Java', role: 'Software Development', level: 'Backend' },
      { name: 'Node.js', role: 'Software Development', level: 'Core' },
      { name: 'PHP & Laravel', role: 'Software Development', level: 'Core' },
      { name: 'MySQL', role: 'Software Development', level: 'Database' },
      { name: 'Cloud VPS & AWS', role: 'Software Development', level: 'Cloud' },
    ],
  },
  {
    id: 'website-seo',
    label: 'Website SEO',
    tagline: 'Technical SEO, Google ranking, and organic search performance',
    items: [
      { name: 'Technical SEO', role: 'Website SEO', level: 'Page-1 SEO' },
      { name: 'Google Search Console', role: 'Website SEO', level: 'Indexing' },
      { name: 'GA4 Analytics', role: 'Website SEO', level: 'Telemetry' },
      { name: 'Schema Markup', role: 'Website SEO', level: 'JSON-LD' },
      { name: 'Google Business', role: 'Website SEO', level: 'Local Maps' },
    ],
  },
  {
    id: 'application-development',
    label: 'Application Development',
    tagline: 'Android, iOS, and cloud web apps engineered for speed',
    items: [
      { name: 'React Native', role: 'Application Development', level: 'iOS & Android' },
      { name: 'Flutter', role: 'Application Development', level: 'Cross-Platform' },
      { name: 'Android Studio', role: 'Application Development', level: 'Native' },
      { name: 'Firebase', role: 'Application Development', level: 'Push & Sync' },
      { name: 'Figma', role: 'Application Development', level: 'App UI/UX' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement Discovery',
    duration: 'Day 1–2',
    summary:
      'We analyze your business workflow, goals, and target audience to plan the right website design, custom software, SEO, or application architecture.',
    deliverables: ['Workflow Assessment', 'Feature & Module Scope', 'Project Delivery Roadmap'],
  },
  {
    step: '02',
    title: 'UI/UX & Content Architecture',
    duration: 'Day 3–5',
    summary:
      'Our designers craft clean, mobile-friendly layouts, intuitive navigation, and SEO-structured wireframes tailored to your brand identity.',
    deliverables: ['Responsive UI Layout', 'Brand & Color Alignment', 'SEO Page Structure'],
  },
  {
    step: '03',
    title: 'Web, Software & App Build',
    duration: 'Week 1–4',
    summary:
      'Our senior developers build your website, custom software platform, or Android & iOS mobile app with clean, fast, scalable architecture.',
    deliverables: ['Frontend & Backend Build', 'App & API Engineering', 'Database & Role Setup'],
  },
  {
    step: '04',
    title: 'Technical SEO & API Integration',
    duration: 'Optimization Phase',
    summary:
      'We implement structured schema, Core Web Vitals speed tuning, and clean REST API integrations so your platform ranks and connects seamlessly.',
    deliverables: ['Technical SEO & Schema', 'Speed & Mobile Tuning', 'API & Payment Sync'],
  },
  {
    step: '05',
    title: 'Testing, Launch & Training',
    duration: 'Go-Live',
    summary:
      'Every website, software system, and app is tested across mobile, tablet, and desktop devices before launch, followed by team training.',
    deliverables: ['Cross-Device QA Check', 'Live Domain Deployment', 'Hands-On Team Training'],
  },
  {
    step: '06',
    title: 'SEO Growth & Ongoing Support',
    duration: 'Ongoing',
    summary:
      'Post-launch, ERP Tech Pro provides ongoing technical support, software updates, bug fixes, and continuous Website SEO improvements.',
    deliverables: ['Technical Maintenance', 'Updates & Bug Fixes', 'Ongoing Website SEO'],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'ERP Tech Pro delivered custom software to manage our daily records, operations, and reports. Their system improved our efficiency, reduced manual work, and made administration easy and professional.',
    author: 'Ankit Sharma',
    role: 'School Administrator',
    location: 'Roorkee, Uttarakhand',
    metric: 'Custom Software',
  },
  {
    quote:
      'We got a professional website design and website SEO services from ERP Tech Pro. Our business visibility on Google improved, and we started getting more customer inquiries and leads.',
    author: 'Neha Gupta',
    role: 'Business Owner',
    location: 'Haridwar, Uttarakhand',
    metric: 'Higher Google Leads',
  },
  {
    quote:
      'ERP Tech Pro built a reliable software and web portal solution with admission management, staff tracking, and reporting. It helped us manage our institution smoothly.',
    author: 'Rahul Verma',
    role: 'College Director',
    location: 'Saharanpur, UP',
    metric: 'Scalable Platform',
  },
  {
    quote:
      'Their website design and SEO services helped our institute rank better on Google. We saw a clear increase in student inquiries and online presence within a short time.',
    author: 'Pooja Singh',
    role: 'Institute Owner',
    location: 'Uttarakhand',
    metric: 'Website SEO Growth',
  },
  {
    quote:
      'ERP Tech Pro built a custom web application for our business. The system is fast, secure, and easy to use. Their development team understands business needs and delivers high-quality solutions.',
    author: 'Amit Kumar',
    role: 'Startup Founder',
    location: 'North India',
    metric: 'Custom Web App',
  },
  {
    quote:
      'Partnering with ERP Tech Pro for our mobile application development and responsive website transformed how students and parents stay connected with our campus on Android and iOS.',
    author: 'Rajeshwar Chauhan',
    role: 'Academy Principal',
    location: 'Roorkee, Uttarakhand',
    metric: 'Mobile & Web App',
  },
];

export const FAQS = [
  {
    question: 'What services does ERP Tech Pro provide?',
    answer:
      'ERP Tech Pro specializes in four core services: Website Design, Software Development, Website SEO, and Application Development (web and Android/iOS mobile apps) for businesses, schools, and organizations.',
  },
  {
    question: 'How do you choose the right software or web solution for my business?',
    answer:
      'We analyze your business requirements, workflow, and goals to recommend the ideal combination of Website Design, Custom Software Development, Website SEO, or Application Development.',
  },
  {
    question: 'Do you offer custom software development for schools and businesses?',
    answer:
      'Yes, we build tailored software solutions to automate daily records, administration, billing, attendance, reporting, and custom business workflows cleanly.',
  },
  {
    question: 'Do you offer responsive website design services?',
    answer:
      'Yes, ERP Tech Pro designs modern, fast-loading, mobile-responsive websites with clean UI/UX and built-in SEO architecture for businesses, schools, and institutes.',
  },
  {
    question: 'How does your Website SEO service help my business grow?',
    answer:
      'Our Website SEO service optimizes page speed, technical structure, schema markup, local Google rankings, and search keywords so your website generates steady organic traffic and leads.',
  },
  {
    question: 'Do you develop both web applications and mobile apps?',
    answer:
      'Yes. Our Application Development practice covers interactive cloud web applications as well as cross-platform Android and iOS mobile apps tailored to your users.',
  },
  {
    question: 'Are your websites and applications mobile-friendly?',
    answer:
      'Yes, every website, software portal, and application we build is fully responsive and tested across mobile, tablet, and desktop screens.',
  },
  {
    question: 'Do you provide support and maintenance services after delivery?',
    answer:
      'Yes, ERP Tech Pro provides ongoing support, maintenance, updates, bug fixes, and technical assistance for every website, software system, and application we build.',
  },
  {
    question: 'How long does it take to complete a website or software project?',
    answer:
      'A responsive Website Design project typically takes 5–10 days, while Custom Software Development or Application Development takes a few weeks depending on features and scope.',
  },
  {
    question: 'Do you provide training after project delivery?',
    answer:
      'Yes, we provide complete hands-on training and guidance after delivering your website, software, or application so your team can manage it effortlessly.',
  },
  {
    question: 'Can I upgrade or expand my software or website features later?',
    answer:
      'Yes, our modular engineering lets you add new pages, software modules, SEO campaigns, or mobile app features anytime as your business grows.',
  },
  {
    question: 'Can you redesign and optimize an existing slow website?',
    answer:
      'Yes. We can modernize your existing website design, rebuild it on fast modern frameworks like React, and apply technical Website SEO to improve rankings and enquiries.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Mr. Mohit Rathor',
    role: 'CEO & Founder',
    image: '/images/team/mohit.png',
    imageClass: 'w-full h-full object-cover object-[50%_49%] scale-[1.85] origin-[50%_46%]',
    bio: 'Leads ERP Tech Pro’s vision, client strategy, and digital transformation across software, web, and mobile solutions.',
    initials: 'MR',
  },
  {
    name: 'Mr. Mayank Sharma',
    role: 'Co-Founder & Manager',
    image: '/images/team/mayank.png',
    bio: 'Oversees business operations, client partnerships, and project delivery across Roorkee and Saharanpur.',
    initials: 'MS',
  },
  {
    name: 'Mr. Dinesh Singh Negi',
    role: 'Senior Developer',
    image: '/images/team/dinesh.png',
    bio: 'Leads custom software development, application architecture, and database security.',
    initials: 'DN',
  },
  {
    name: 'Mr. Sumit Saini',
    role: 'Project Manager',
    image: '/images/team/sumit.png',
    bio: 'Coordinates sprint milestones, client onboarding, training schedules, and timely project delivery.',
    initials: 'SS',
  },
  {
    name: 'Miss Parul Bharteja',
    role: 'SEO & Growth Specialist',
    image: '/images/team/parul.png',
    bio: 'Drives technical Website SEO, Google ranking strategies, and organic lead generation.',
    initials: 'PB',
  },
  {
    name: 'Miss Akanksha',
    role: 'Client Solutions Manager',
    image: '/images/team/akanksha.png',
    imageClass: 'w-full h-full object-cover object-[50%_18%] scale-[1.15]',
    bio: 'Guides businesses, schools, and institutes in choosing the right Website Design, Software, SEO, or App roadmap.',
    initials: 'AK',
  },
  {
    name: 'Mr. Love Saini',
    role: 'Web Developer',
    image: '/images/team/love.png',
    bio: 'Specializes in responsive Website Design, institutional portals, and conversion-focused frontend interfaces.',
    initials: 'LS',
  },
  {
    name: 'Mr. Rudra',
    role: 'Backend & App Developer',
    image: '/images/team/rudra.png',
    bio: 'Engineers secure server APIs, custom software backends, and mobile application integrations.',
    initials: 'RD',
  },
  {
    name: 'Mr. Sandeep Kumar',
    role: 'Client Executive',
    image: '/images/team/sandeep.png',
    bio: 'Supports client consultations, live software demos, and regional onboarding.',
    initials: 'SK',
  },
  {
    name: 'Mr. Abhishek',
    role: 'UI & Media Designer',
    image: '/images/team/abhishek.png',
    bio: 'Crafts clean visual assets, UI graphics, and brand creatives for modern websites and apps.',
    initials: 'AB',
  },
];

export const BLOG_POSTS = [
  {
    id: 'best-website-design-company-roorkee',
    title: 'Best Website Design Company in Roorkee for Business Growth',
    category: 'Website Design',
    image: '/images/service-web-design.jpg',
    readTime: '5 min read',
    author: 'Mr. Love Saini',
    authorRole: 'Web Developer',
    excerpt:
      'Discover how fast, mobile-first, SEO-ready website design helps businesses in Roorkee & Saharanpur build brand trust and capture qualified leads.',
    highlights: [
      'Mobile-responsive layouts built for instant loading on 4G/5G devices',
      'Clean UI/UX structure aligned with Website SEO best practices',
      'Direct enquiry form integration to convert local website traffic',
    ],
    content: [
      'Customers in Roorkee and Saharanpur almost always evaluate a business online before visiting in person or making a phone call. A slow or outdated website immediately weakens credibility, whereas a clean, responsive web presence establishes authority within seconds.',
      'At ERP Tech Pro, we engineer business websites with clean UI/UX, rapid load performance, structured service pages, and seamless enquiry touchpoints so visitors can connect with your team effortlessly.',
      'Combining clean frontend design with technical Website SEO ensures your business appears prominently when local buyers search for your services across Roorkee and Saharanpur.',
    ],
  },
  {
    id: 'why-businesses-need-custom-software-roorkee',
    title: 'Why Growing Organizations in Roorkee Need Custom Software',
    category: 'Software Development',
    image: '/images/service-software-dev.jpg',
    readTime: '6 min read',
    author: 'Mr. Dinesh Singh Negi',
    authorRole: 'Senior Developer',
    excerpt:
      'Custom software development empowers schools and businesses in Roorkee to automate records, billing, attendance, and operational reporting.',
    highlights: [
      'Paperless online records, admissions, and automated workflows',
      'Accurate billing, fee tracking, and transparent financial reports',
      'Role-based cloud access for administrators, staff, and managers',
    ],
    content: [
      'Managing hundreds or thousands of records manually through registers and spreadsheets creates avoidable administrative bottlenecks. Forward-thinking schools and enterprises in Roorkee are adopting custom software systems to eliminate repetitive manual work.',
      'From record management and automated fee or invoice generation to attendance tracking and real-time reporting, ERP Tech Pro builds reliable software tailored to your exact workflow.',
      'With dedicated portals and clean dashboards, organizations operate with higher accuracy, stronger transparency, and effortless day-to-day coordination.',
    ],
  },
  {
    id: 'top-website-seo-strategies-saharanpur',
    title: 'Top Website SEO Strategies for Businesses in Saharanpur',
    category: 'Website SEO',
    image: '/images/service-website-seo.jpg',
    readTime: '5 min read',
    author: 'Miss Parul Bharteja',
    authorRole: 'SEO & Growth Specialist',
    excerpt:
      'Proven Website SEO playbooks—from technical Core Web Vitals to local search keywords—for growing businesses in Saharanpur & Roorkee.',
    highlights: [
      'Local search & Google Map optimization for Saharanpur & Roorkee keywords',
      'Fast page speed and semantic HTML5/schema structure',
      'Dedicated service landing pages built to convert organic traffic',
    ],
    content: [
      'Competition across Saharanpur and Roorkee’s education, retail, and service sectors continues to accelerate. Relying solely on referrals limits predictable growth when customers actively search on Google every day.',
      'A balanced Website SEO strategy combines clean technical speed, structured schema markup, city-specific service pages, and Google Business Profile optimization.',
      'ERP Tech Pro helps brands across Saharanpur and Roorkee improve search rankings and turn organic Google visibility into steady enquiries.',
    ],
  },
  {
    id: 'mobile-application-development-guide',
    title: 'Mobile & Web Application Development Guide for Businesses',
    category: 'Application Development',
    image: '/images/service-app-dev.jpg',
    readTime: '4 min read',
    author: 'Mr. Mohit Rathor',
    authorRole: 'CEO & Founder',
    excerpt:
      'How custom Android, iOS, and cloud web applications streamline customer engagement, bookings, and daily operations.',
    highlights: [
      'Cross-platform Android & iOS apps built with React Native & Flutter',
      'Real-time cloud synchronization and instant push notifications',
      'Intuitive mobile interfaces designed for everyday users',
    ],
    content: [
      'Customers and students expect instant mobile access—whether checking updates, submitting forms, or managing accounts on the go.',
      'ERP Tech Pro designs and engineers custom web applications and cross-platform Android & iOS mobile apps featuring fast performance, secure cloud APIs, and clean user experiences.',
      'From initial UI wireframes to Play Store and App Store deployment, we build applications engineered for real-world reliability.',
    ],
  },
  {
    id: 'how-to-rank-on-google-first-page',
    title: 'How to Rank Your Website on Google’s First Page Without Paid Ads',
    category: 'Website SEO',
    image: '/images/blog-google-ranking.jpg',
    readTime: '6 min read',
    author: 'Miss Parul Bharteja',
    authorRole: 'SEO & Growth Specialist',
    excerpt:
      'A practical Website SEO checklist covering site speed, semantic headings, local service pages, and Google Business optimization.',
    highlights: [
      'Clean technical SEO, fast Core Web Vitals, and mobile-first indexing',
      'Structured JSON-LD schema and city-specific service pages',
      'Consistent Google Business Profile updates and authentic client reviews',
    ],
    content: [
      'Ranking organically on Google’s first page rewards websites that combine fast technical performance with genuinely helpful, well-structured local content.',
      'Start by ensuring your website loads rapidly on mobile devices, uses clear heading hierarchy, and includes dedicated pages for every core service and city you serve.',
      'Pairing on-page technical Website SEO with an active Google Business Profile compounds organic enquiries steadily over time.',
    ],
  },
  {
    id: 'cloud-software-benefits-roorkee-saharanpur',
    title: 'Benefits of Cloud Software Development in Roorkee & Saharanpur',
    category: 'Software Development',
    image: '/images/about-team-collab.jpg',
    readTime: '5 min read',
    author: 'Mr. Sumit Saini',
    authorRole: 'Project Manager',
    excerpt:
      'Why cloud-hosted custom software delivers anytime access, automated backups, and seamless team coordination for organizations in Roorkee & Saharanpur.',
    highlights: [
      'Access records, billing logs, and reports securely from anywhere',
      'Zero local server maintenance with automated encrypted cloud backups',
      'Hands-on staff training from our Roorkee & Saharanpur offices',
    ],
    content: [
      'Unlike legacy desktop software tied to a single office computer, modern cloud software lets managers, accountants, and staff across Roorkee and Saharanpur work securely from anywhere.',
      'Every update—from daily attendance to fee receipts and operational reports—syncs in real time across departments with automated cloud backups.',
      'ERP Tech Pro pairs cloud software deployment with complete hands-on staff training from our Roorkee Head Office and Saharanpur Corporate Office so your team feels confident from day one.',
    ],
  },
  {
    id: 'progressive-web-apps-vs-mobile-apps',
    title: 'Web Applications vs Native Mobile Apps: Choosing the Right Stack',
    category: 'Application Development',
    image: '/images/blog-web-vs-mobile.jpg',
    readTime: '4 min read',
    author: 'Mr. Rudra',
    authorRole: 'Backend & App Developer',
    excerpt:
      'Compare React.js cloud web apps with Flutter and React Native mobile applications to pick the best architecture for your launch.',
    highlights: [
      'When browser-based React web applications deliver the fastest ROI',
      'Why React Native and Flutter accelerate iOS & Android delivery',
      'Shared REST APIs connecting web portals and mobile apps seamlessly',
    ],
    content: [
      'Choosing between a cloud web application and a dedicated mobile app depends on how your users interact with your product daily.',
      'For admin dashboards and customer portals, a fast React.js web application works across every browser without downloads. When offline access and push notifications matter, React Native or Flutter mobile apps shine.',
      'At ERP Tech Pro, our Application Development team builds unified backend APIs so your web and mobile apps stay perfectly in sync.',
    ],
  },
  {
    id: 'responsive-website-design-trends',
    title: 'Modern Responsive Website Design Principles That Drive Conversions',
    category: 'Website Design',
    image: '/images/blog-responsive-design.jpg',
    readTime: '5 min read',
    author: 'Mr. Mayank Sharma',
    authorRole: 'Co-Founder & Manager',
    excerpt:
      'How clean typography, mobile-first grids, fast loading speed, and clear call-to-action flows turn website visitors into enquiries.',
    highlights: [
      'Clear visual hierarchy with fast-scanning headlines and service cards',
      'Mobile-first layouts engineered for effortless thumb navigation',
      'Strategic enquiry buttons that eliminate friction for prospective clients',
    ],
    content: [
      'A high-converting website does more than look attractive—it guides visitors effortlessly toward understanding your services and contacting your team.',
      'Clean spacing, legible typography, fast-loading assets, and mobile-first responsiveness all directly reduce bounce rates and improve user trust.',
      'ERP Tech Pro crafts bespoke website designs tailored to convert visitors across schools, institutes, startups, and established enterprises.',
    ],
  },
  {
    id: 'api-driven-software-integration',
    title: 'API-Driven Software Development & Database Architecture',
    category: 'Software Development',
    image: '/images/blog-api-database.jpg',
    readTime: '5 min read',
    author: 'Mr. Dinesh Singh Negi',
    authorRole: 'Senior Developer',
    excerpt:
      'Eliminate manual data entry by connecting your website forms, custom software, MySQL databases, and reporting dashboards via clean APIs.',
    highlights: [
      'Synchronize website enquiries directly into your business software',
      'Structured MySQL & cloud databases built for speed and reliability',
      'Modular software architecture ready to scale as your business grows',
    ],
    content: [
      'Many growing businesses outgrow disconnected tools when staff have to re-enter enquiries, invoices, or inventory counts manually across separate systems.',
      'API-driven custom software development bridges those gaps—automatically syncing website leads, user records, and reporting dashboards into one source of truth.',
      'ERP Tech Pro builds modular, database-backed software engineered for accuracy, security, and long-term business scale.',
    ],
  },
];
