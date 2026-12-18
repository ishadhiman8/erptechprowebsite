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

export const SUB_SERVICE_GROUPS = [
  {
    id: 'website-designing',
    title: 'Website Designing',
    parentServiceId: 'website-design',
    badge: '10 Specialized Services',
    description:
      'Visual web design disciplines covering ecommerce storefronts, responsive UI, static & dynamic sites, redesigns, SEO layouts, landing pages, and transparent design packages.',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    parentServiceId: 'software-development',
    badge: '9 Specialized Services',
    description:
      'Full-stack engineering across PHP, WordPress, Magento, Drupal, Joomla, Zen Cart, bespoke CMS platforms, and multi-user web portals.',
  },
  {
    id: 'website-seo',
    title: 'Website SEO',
    parentServiceId: 'website-seo',
    badge: '9 Specialized Services',
    description:
      'Complete search engine optimization covering On-Page & Off-Page SEO, link building, local Roorkee & Saharanpur rankings, and monthly SEO packages.',
  },
  {
    id: 'application-development',
    title: 'Application Development',
    parentServiceId: 'application-development',
    badge: '4 Specialized Services',
    description:
      'End-to-end engineering for cloud web applications, native Android apps, iOS apps, and cross-platform mobile products built for speed.',
  },
];

export const SUB_SERVICES = [
  // WEBSITE DESIGNING (10)
  {
    id: 'ecommerce-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Ecommerce Web Designing',
    icon: 'ShoppingBag',
    badge: 'Online Store UI',
    timeline: '7–14 Days',
    metric: 'High Checkout Conversion',
    image: '/images/sub-ecommerce.jpg',
    shortDesc:
      'Conversion-focused online storefronts with clean product catalogs, category filters, shopping carts, and smooth mobile checkout flows.',
    fullDesc:
      'Our Ecommerce Web Designing service transforms browsers into buyers with fast-loading storefronts, clear product photography grids, smart filtering, UPI/card payment gateway readiness, and friction-free mobile checkout experiences tailored for retail and D2C brands.',
    deliverables: [
      'Custom product catalog, collection & variant UI layouts',
      'Mobile-friendly cart drawer, wishlist & multi-step checkout flow',
      'Payment gateway, GST invoicing & shipping status readiness',
      'Category SEO structure, rich snippets & fast image loading',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'responsive-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Responsive Web Designing',
    icon: 'MonitorSmartphone',
    badge: 'All-Screen UI',
    timeline: '5–10 Days',
    metric: 'Mobile, Tablet & Laptop Ready',
    image: '/images/sub-responsive.jpg',
    shortDesc:
      'Fluid, mobile-first layouts engineered to look crisp and navigate effortlessly across smartphones, tablets, laptops, and desktops.',
    fullDesc:
      'Every visitor arrives on a different screen size. Our Responsive Web Designing builds fluid CSS Grid & Flexbox interfaces with touch-friendly menus, legible typography, and adaptive media so your brand works cleanly on every device.',
    deliverables: [
      'Fluid breakpoints calibrated for mobile, tablet, laptop & desktop',
      'Thumb-friendly mobile navigation drawers & sticky CTAs',
      'Zero horizontal overflow & crisp Retina/HiDPI visuals',
      'Cross-browser testing across Chrome, Safari, Edge & Firefox',
    ],
    tech: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Figma'],
  },
  {
    id: 'static-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Static Web Designing',
    icon: 'FileText',
    badge: 'Fast Brochure Sites',
    timeline: '3–5 Days',
    metric: 'Ultra-Fast Page Load',
    image: '/images/sub-static.jpg',
    shortDesc:
      'Lightweight, budget-friendly business websites built for instant speed, strong security, and clear company presentation.',
    fullDesc:
      'Ideal for local firms, schools, clinics, and startups needing an authoritative online presence quickly. Static websites load in milliseconds, cost very little to host, require minimal maintenance, and spotlight your core services cleanly.',
    deliverables: [
      'Clean multi-page company profile & service showcase',
      'Lightweight semantic HTML5 & CSS3 codebase with sub-second loads',
      'Enquiry form, Google Maps location embed & WhatsApp quick chat',
      'SSL-ready deployment with complete source code ownership',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'dynamic-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Dynamic Web Designing',
    icon: 'Database',
    badge: 'Admin Managed',
    timeline: '7–14 Days',
    metric: 'Live Admin Content Control',
    image: '/images/blog-cloud-software.jpg',
    shortDesc:
      'Database-driven websites with easy admin panels allowing your team to update pages, news notices, galleries, and products anytime.',
    fullDesc:
      'Our Dynamic Web Designing pairs refined front-end layouts with secure backend admin dashboards so schools, institutes, and growing companies can publish notices, edit catalogues, manage blogs, and capture enquiries in real time without touching code.',
    deliverables: [
      'Role-based admin dashboard to manage pages, media & notices',
      'Database-connected listings, search filters & dynamic detail views',
      'Lead capture storage with instant email & WhatsApp notifications',
      'Automated database backups & performance optimization',
    ],
    tech: ['React.js', 'PHP & Laravel', 'Node.js', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 'flash-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Flash Web Designing',
    icon: 'Sparkles',
    badge: 'Interactive Motion UI',
    timeline: '6–12 Days',
    metric: 'HTML5 Motion Experience',
    image: '/images/sub-motion.jpg',
    shortDesc:
      'Rich interactive animated websites powered by modern HTML5, Canvas, and CSS3 motion—bringing Flash-style visual energy to every device.',
    fullDesc:
      'Built for brands that want high-impact visual storytelling, interactive showcases, smooth micro-animations, and rich motion transitions. We deliver classic Flash-style engaging experiences using modern HTML5, Canvas, and GPU-accelerated animations that work smoothly on mobile and desktop browsers.',
    deliverables: [
      'Interactive animated hero sequences & engaging visual transitions',
      'Plugin-free HTML5 Canvas / SVG motion compatible with iOS & Android',
      'Custom product reveals, interactive galleries & smooth scroll choreography',
      'Optimized frame rates so animations stay smooth without slowing load time',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Figma'],
  },
  {
    id: 'custom-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Custom Web Designing',
    icon: 'Palette',
    badge: 'Bespoke Identity',
    timeline: '7–14 Days',
    metric: '100% Tailor-Made UI',
    image: '/images/sub-custom-ui.jpg',
    shortDesc:
      'Original, zero-template website designs crafted from scratch around your brand colors, typography, and unique conversion goals.',
    fullDesc:
      'Stand apart from cookie-cutter templates. Our designers craft custom wireframes, typography hierarchies, and visual components tailored exclusively to your audience, industry positioning, and lead generation workflow.',
    deliverables: [
      'Bespoke Figma wireframes & visual design system from scratch',
      'Custom iconography, section flows & conversion-focused CTAs',
      'Hand-crafted React / HTML5 front-end matching pixel specifications',
      'Accessible contrast, crisp typography & brand guideline consistency',
    ],
    tech: ['Figma', 'React.js', 'Tailwind CSS', 'HTML5', 'JavaScript'],
  },
  {
    id: 'website-redesigning',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Website Redesigning',
    icon: 'RefreshCw',
    badge: 'Modern Upgrade',
    timeline: '5–10 Days',
    metric: 'Higher Speed & Leads',
    image: '/images/sub-redesign.jpg',
    shortDesc:
      'Upgrade outdated, slow, or non-mobile websites into fast, clean, high-converting modern web experiences without losing SEO value.',
    fullDesc:
      'If your existing site looks dated, breaks on mobile phones, or fails to generate enquiries, our Website Redesigning service refreshes the entire UI, boosts Core Web Vitals speed, preserves existing URL rankings with clean redirects, and modernizes lead flows.',
    deliverables: [
      'Full UI/UX audit identifying friction, speed & mobile issues',
      'Modern visual overhaul aligned with current brand positioning',
      '301 redirect mapping & metadata preservation to protect Google rankings',
      'Improved call-to-action flows, WhatsApp integration & forms',
    ],
    tech: ['React.js', 'Tailwind CSS', 'HTML5', 'Technical SEO', 'Google Search Console'],
  },
  {
    id: 'seo-web-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'SEO Web Designing',
    icon: 'Search',
    badge: 'Search-Ready Build',
    timeline: '6–12 Days',
    metric: 'Clean Crawl Architecture',
    image: '/images/sub-seo-onpage.jpg',
    shortDesc:
      'Search-engine friendly website structures designed with clean headings, schema markup, fast Core Web Vitals, and high organic visibility.',
    fullDesc:
      'Great rankings start inside website architecture. Our SEO Web Designing combines attractive visual layouts with clean H1–H3 semantic hierarchy, structured JSON-LD schema, optimized image alt tags, XML sitemaps, and rapid mobile page speed from day one.',
    deliverables: [
      'Semantic HTML5 heading hierarchy & clean keyword-focused URLs',
      'Schema.org JSON-LD markup, Open Graph tags & XML sitemaps',
      'Core Web Vitals tuning for LCP, CLS & fast mobile scores',
      'Internal linking structure built to lift key service & city pages',
    ],
    tech: ['Technical SEO', 'HTML5', 'Schema Markup', 'Google Search Console', 'GA4 Analytics'],
  },
  {
    id: 'landing-page-designing',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Landing Page Designing',
    icon: 'LayoutTemplate',
    badge: 'Campaign Conversion',
    timeline: '3–5 Days',
    metric: 'Built For Ad & Lead ROI',
    image: '/images/sub-landing.jpg',
    shortDesc:
      'Focused single-goal landing pages crafted for Google Ads, Meta campaigns, admission drives, and product launches with high lead capture.',
    fullDesc:
      'Paid ads and admission campaigns need zero distractions. Our Landing Page Designing isolates one clear value proposition with compelling proof points, fast mobile loading, trust badges, and prominent enquiry/WhatsApp capture forms.',
    deliverables: [
      'Focused above-the-fold headline, visual proof & lead form',
      'Distraction-free single conversion goal architecture',
      'GA4 & ad pixel conversion tracking event readiness',
      'Fast A/B-ready variants tailored to mobile traffic',
    ],
    tech: ['React.js', 'Tailwind CSS', 'HTML5', 'GA4 Analytics'],
  },
  {
    id: 'web-design-packages',
    group: 'website-designing',
    groupTitle: 'Website Designing',
    parentServiceId: 'website-design',
    title: 'Web Design Packages',
    icon: 'Package',
    badge: 'Transparent Tiers',
    timeline: '5–14 Days',
    metric: 'Startup to Enterprise',
    image: '/images/blog-web-vs-mobile.jpg',
    shortDesc:
      'Flexible Starter, Business Growth, and Custom Portal website packages bundled cleanly with responsive UI, SSL, and ongoing support.',
    fullDesc:
      'Pick a transparent web design package built for your stage—from 5-page Starter Business Sites to 15+ page Dynamic School/Enterprise Portals and Full Ecommerce Storefronts—complete with responsive mobile design, SEO basics, and team training.',
    deliverables: [
      'Starter Website Package: 5-page responsive site + enquiry form & map',
      'Business Growth Package: 10–15 pages + dynamic CMS & Technical SEO',
      'Enterprise / School Portal Package: Custom modules, admissions & gallery',
      'Optional annual hosting, SSL certificate & priority maintenance plans',
    ],
    tech: ['HTML5', 'CSS3', 'React.js', 'WordPress', 'Tailwind CSS'],
  },

  // WEBSITE DEVELOPMENT (9)
  {
    id: 'magento-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Magento Web Development',
    icon: 'ShoppingBag',
    badge: 'Enterprise Store',
    timeline: '3–6 Weeks',
    metric: 'Multi-Store Scale',
    image: '/images/sub-ecommerce.jpg',
    shortDesc:
      'Enterprise-grade Magento e-commerce development for large SKU catalogs, multi-warehouse inventory, and custom checkout extensions.',
    fullDesc:
      'Built for established retailers managing hundreds or thousands of products. Our Magento Web Development covers custom theme implementation, multi-store configuration, payment/shipping integrations, ERP inventory sync, and performance caching.',
    deliverables: [
      'Custom responsive Magento storefront setup & category architecture',
      'Multi-currency, tax rules & regional shipping carrier integrations',
      'Custom extensions, ERP inventory sync & order management workflows',
      'Full-page caching, security hardening & speed optimization',
    ],
    tech: ['PHP & Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'wordpress-website',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'WordPress Website',
    icon: 'Globe',
    badge: 'Flexible CMS',
    timeline: '5–12 Days',
    metric: 'Easy Content Publishing',
    image: '/images/sub-wordpress.jpg',
    shortDesc:
      'Clean, fast WordPress websites and WooCommerce stores engineered with custom lightweight themes, SEO plugins, and hardened security.',
    fullDesc:
      'Empower your staff to publish articles, update pages, and manage products effortlessly. We build clean WordPress websites without bloated templates—combining custom block layouts, WooCommerce support, speed caching, and security hardening.',
    deliverables: [
      'Custom responsive WordPress theme tailored to your brand',
      'Gutenberg blocks / intuitive page builder for non-technical editing',
      'Yoast/RankMath Technical SEO setup, sitemap & WooCommerce support',
      'Security firewall, backup schedule & image compression setup',
    ],
    tech: ['WordPress', 'PHP & Laravel', 'MySQL', 'HTML5', 'Technical SEO'],
  },
  {
    id: 'php-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'PHP Web Development',
    icon: 'Code2',
    badge: 'Server-Side Core',
    timeline: '2–5 Weeks',
    metric: 'Reliable Backend Logic',
    image: '/images/sub-php-laravel.jpg',
    shortDesc:
      'Clean, modular PHP and Laravel web development powering business portals, API backends, custom forms, and relational MySQL systems.',
    fullDesc:
      'From lightweight custom modules to full Laravel business applications, our PHP Web Development delivers maintainable MVC architecture, parameterized MySQL queries, REST endpoints, and smooth server performance.',
    deliverables: [
      'Custom PHP & Laravel backend architecture with MVC structure',
      'Secure authentication, validation & CSRF/SQL-injection protection',
      'REST APIs, PDF report generators & automated email/SMS triggers',
      'Clean MySQL schema design & production deployment tuning',
    ],
    tech: ['PHP & Laravel', 'MySQL', 'JavaScript', 'HTML5', 'Cloud VPS & AWS'],
  },
  {
    id: 'drupal-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Drupal Web Development',
    icon: 'Layers',
    badge: 'Structured CMS',
    timeline: '2–5 Weeks',
    metric: 'Enterprise Governance',
    image: '/images/blog-api-database.jpg',
    shortDesc:
      'Structured Drupal CMS solutions built for institutions, multi-department portals, complex taxonomies, and strict role-based permissions.',
    fullDesc:
      'Drupal excels when large organizations need granular editorial approvals, multi-site content sharing, and high security compliance. Our developers design clean Drupal content types, Views, custom modules, and responsive themes.',
    deliverables: [
      'Custom Drupal content types, taxonomies & View listings',
      'Granular multi-role editorial permissions & publishing workflows',
      'Responsive accessible theming & third-party API integrations',
      'Security patch maintenance, caching & database performance tuning',
    ],
    tech: ['PHP & Laravel', 'MySQL', 'HTML5', 'CSS3', 'Cloud VPS & AWS'],
  },
  {
    id: 'joomla-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Joomla Web Development',
    icon: 'Boxes',
    badge: 'Portal & Community',
    timeline: '2–4 Weeks',
    metric: 'Modular Extensions',
    image: '/images/service-web-design.jpg',
    shortDesc:
      'Flexible Joomla website development featuring custom templates, member directories, multilingual support, and organized article hubs.',
    fullDesc:
      'Ideal for associations, academies, directories, and content-rich corporate sites needing out-of-the-box access control and multilingual readiness. We configure clean Joomla architectures with custom templates and extensions.',
    deliverables: [
      'Custom responsive Joomla template & module position layout',
      'Member directories, event calendars & categorized knowledge hubs',
      'ACL permission configuration & multilingual page readiness',
      'Core optimization, SEO-friendly URLs & regular backup setup',
    ],
    tech: ['PHP & Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'portal-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Portal Development',
    icon: 'Cpu',
    badge: 'Multi-User Systems',
    timeline: '3–8 Weeks',
    metric: 'Student, Client & B2B',
    image: '/images/sub-portal.jpg',
    shortDesc:
      'Dedicated B2B, B2C, student admission, institute franchise, and vendor portals with secure logins, dashboards, and document workflows.',
    fullDesc:
      'We engineer interactive online portals where students, franchisees, vendors, or customers log in to submit records, download certificates, track statuses, pay fees, and view live analytics—built on clean databases and responsive interfaces.',
    deliverables: [
      'Multi-role login dashboards (Admin, Staff, Student, Vendor)',
      'Admission forms, result lookup, certificate & ID card generation',
      'Automated SMS/WhatsApp alerts, fee receipts & audit logs',
      'Exportable Excel/PDF reports & scalable cloud database hosting',
    ],
    tech: ['React.js', 'Node.js', 'PHP & Laravel', 'MySQL', 'Cloud VPS & AWS'],
  },
  {
    id: 'custom-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Custom Web Development',
    icon: 'Wrench',
    badge: 'Full-Stack Bespoke',
    timeline: '3–8 Weeks',
    metric: 'Built To Your Spec',
    image: '/images/service-software-dev.jpg',
    shortDesc:
      'Ground-up custom web engineering tailored around proprietary business logic, custom workflows, calculators, and third-party APIs.',
    fullDesc:
      'When off-the-shelf software forces awkward compromises, our Custom Web Development crafts every screen, API endpoint, validation rule, and database table strictly around how your business wins.',
    deliverables: [
      'Custom React.js frontend & Node.js / Laravel API engineering',
      'Interactive EMI calculators, booking engines & workflow tools',
      'Third-party WhatsApp, payment, courier & CRM webhook integrations',
      'Full Git repository ownership, documentation & launch support',
    ],
    tech: ['React.js', 'Node.js', 'PHP & Laravel', 'MySQL', 'GitHub'],
  },
  {
    id: 'cms-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'CMS Web Development',
    icon: 'Database',
    badge: 'Structured Publishing',
    timeline: '1–3 Weeks',
    metric: 'Zero-Code Content Edits',
    image: '/images/sub-wordpress.jpg',
    shortDesc:
      'Intuitive content management systems letting non-technical staff add notices, blogs, photo galleries, and landing pages safely.',
    fullDesc:
      'Stop waiting on developers for everyday text and photo edits. Our CMS Web Development puts clean publishing tools in your team’s hands with media cropping, SEO metadata fields, draft previews, and fast front-end delivery.',
    deliverables: [
      'Simple dashboard for pages, blogs, notices, banners & galleries',
      'Built-in SEO title, meta description & alt-text fields',
      'Role permissions keeping design layouts protected during edits',
      'Scheduled backups & staff walkthrough training session',
    ],
    tech: ['WordPress', 'PHP & Laravel', 'React.js', 'MySQL'],
  },
  {
    id: 'zen-cart-web-development',
    group: 'website-development',
    groupTitle: 'Website Development',
    parentServiceId: 'software-development',
    title: 'Zen Cart Web Development',
    icon: 'ShoppingBag',
    badge: 'Classic Storefront',
    timeline: '2–4 Weeks',
    metric: 'Custom Store & Maintenance',
    image: '/images/sub-ecommerce.jpg',
    shortDesc:
      'Dependable Zen Cart store setup, responsive template upgrades, payment/shipping module integration, and legacy store modernization.',
    fullDesc:
      'Whether launching a streamlined Zen Cart online shop or upgrading an existing Zen Cart storefront for mobile responsiveness and modern payment gateways, our developers keep your catalog fast, secure, and conversion-ready.',
    deliverables: [
      'Mobile-responsive Zen Cart template design & category UI',
      'Payment gateway, shipping rate & tax zone configurations',
      'Store version upgrades, security patches & database cleanup',
      'SEO URL structure & product feed optimization',
    ],
    tech: ['PHP & Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
  },

  // WEBSITE SEO (9)
  {
    id: 'on-page-optimization',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'On Page Optimization',
    icon: 'Search',
    badge: 'On-Site SEO',
    timeline: '1–2 Weeks',
    metric: 'Higher Crawl & Relevance',
    image: '/images/sub-seo-onpage.jpg',
    shortDesc:
      'Precision meta tags, H1–H3 heading hierarchy, internal links, image alt optimization, schema markup, and clean keyword placement across every page.',
    fullDesc:
      'On Page Optimization strengthens every technical and content signal directly on your website so search engines understand what each service page ranks for and convert organic visitors cleanly.',
    deliverables: [
      'Complete title tag, meta description & URL slug optimization',
      'Clean H1–H3 semantic heading structure & keyword mapping',
      'JSON-LD Schema markup, XML sitemap & robots.txt configuration',
      'Core Web Vitals speed & mobile usability tuning',
    ],
    tech: ['Technical SEO', 'Google Search Console', 'Schema Markup', 'HTML5'],
  },
  {
    id: 'off-page-optimization',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'Off Page Optimization',
    icon: 'TrendingUp',
    badge: 'Domain Authority',
    timeline: 'Ongoing / Monthly',
    metric: 'Trust & Citation Growth',
    image: '/images/blog-seo.jpg',
    shortDesc:
      'Ethical off-site authority building through high-trust business citations, brand mentions, editorial placements, and clean outreach.',
    fullDesc:
      'Beyond your own pages, Google measures external trust signals. Our Off Page Optimization builds steady, natural domain authority across verified Indian and global platforms without risky shortcuts.',
    deliverables: [
      'Competitor backlink gap analysis & safe outreach plan',
      'NAP consistency across verified business directories & citations',
      'Editorial content distribution & brand mention campaigns',
      'Toxic link disavow audits & monthly authority reports',
    ],
    tech: ['Technical SEO', 'GA4 Analytics', 'Google Business', 'Google Search Console'],
  },
  {
    id: 'link-building-services',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'Link Building Services',
    icon: 'Globe',
    badge: 'Quality Backlinks',
    timeline: 'Ongoing / Monthly',
    metric: 'High-Authority Links',
    image: '/images/blog-google-ranking.jpg',
    shortDesc:
      'White-hat, relevant backlink acquisition focused on editorial guest articles, resource pages, and trusted regional industry directories.',
    fullDesc:
      'Not all backlinks carry equal weight. Our Link Building Services prioritize genuine relevance, healthy anchor-text ratios, and steady authority growth that sustains Page-1 rankings through algorithm updates.',
    deliverables: [
      'Manual white-hat outreach to relevant industry blogs & portals',
      'Balanced anchor-text planning protecting long-term domain health',
      'Resource-page placements & broken-link reclamation',
      'Live backlink tracker report with domain metrics every month',
    ],
    tech: ['Technical SEO', 'Google Search Console', 'GA4 Analytics'],
  },
  {
    id: 'directory-submission-services',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'Directory Submission Services',
    icon: 'Layers',
    badge: 'Business Listings',
    timeline: '7–14 Days',
    metric: 'Verified NAP Profiles',
    image: '/images/service-website-seo.jpg',
    shortDesc:
      'Manual submissions to high-trust Indian and niche business directories with accurate Name, Address, Phone (NAP) citations for local search visibility.',
    fullDesc:
      'Consistent local listings help search engines verify your business legitimacy across Roorkee, Saharanpur, and North India. We submit your business manually into clean, high-authority categories.',
    deliverables: [
      'Manual submissions across 50+ high-trust Indian & industry directories',
      'Consistent business Name, Address, Phone & website URL citations',
      'Google Business Profile category & service syncing',
      'Spreadsheet verification report with every live listing URL',
    ],
    tech: ['Google Business', 'Technical SEO', 'Google Search Console'],
  },
  {
    id: 'social-bookmarking-services',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'Social Bookmarking Services',
    icon: 'Sparkles',
    badge: 'Faster Indexing',
    timeline: 'Ongoing / Weekly',
    metric: 'Rapid Discovery & Signals',
    image: '/images/blog-seo.jpg',
    shortDesc:
      'Structured content bookmarking across reputable social discovery platforms to accelerate search indexing and drive referral clicks.',
    fullDesc:
      'Whenever you publish a new service page, blog article, or admission notice, manual social bookmarking speeds up search engine crawling and widens initial referral reach cleanly.',
    deliverables: [
      'Manual submission of new URLs to reputable high-DA bookmarking hubs',
      'Keyword-aligned titles, concise summaries & clean category tags',
      'Faster crawl frequency for newly published pages & blog posts',
      'Clean monthly bookmarking submission log',
    ],
    tech: ['Technical SEO', 'GA4 Analytics', 'Google Search Console'],
  },
  {
    id: 'guaranteed-seo-services',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'Guaranteed SEO Services',
    icon: 'ShieldCheck',
    badge: 'Milestone Driven',
    timeline: '3–6 Months',
    metric: 'Measurable Ranking SLA',
    image: '/images/blog-google-ranking.jpg',
    shortDesc:
      'Transparent, milestone-backed SEO campaigns combining technical fixes, local SEO, content updates, and monthly keyword ranking commitments.',
    fullDesc:
      'Our Guaranteed SEO Services focus on realistic, high-intent commercial and institutional keywords—backing every campaign with transparent deliverables, Google Search Console tracking, and measurable Page-1 growth targets.',
    deliverables: [
      'Baseline audit & high-intent commercial keyword roadmap',
      'Full on-page, technical schema & speed optimization fixes',
      'Monthly authority backlinks, Google Maps & landing copy updates',
      'Transparent GA4 & Search Console lead conversion reporting',
    ],
    tech: ['Technical SEO', 'Google Search Console', 'GA4 Analytics', 'Schema Markup'],
  },
  {
    id: 'seo-services-in-roorkee',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'SEO Services in Roorkee',
    icon: 'TrendingUp',
    badge: 'Roorkee Local SEO',
    timeline: 'Monthly Plans',
    metric: 'Rank #1 in Roorkee',
    image: '/images/service-website-seo.jpg',
    shortDesc:
      'Hyper-local SEO & Google Maps optimization helping businesses, schools, institutes, and clinics in Roorkee dominate local Google searches.',
    fullDesc:
      'Managed directly from our Roorkee Head Office, our local SEO team optimizes your Google Business Profile, regional landing pages, and city keywords so customers searching in Roorkee & Haridwar call and visit your business first.',
    deliverables: [
      'Google Business Profile verification & local Map Pack ranking',
      'Roorkee & Haridwar city keyword targeting & local landing copy',
      'Review generation workflow & regional business citations',
      'Monthly call, direction request & enquiry lead tracking',
    ],
    tech: ['Google Business', 'Technical SEO', 'Schema Markup', 'GA4 Analytics'],
  },
  {
    id: 'seo-services-in-saharanpur',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'SEO Services in Saharanpur',
    icon: 'TrendingUp',
    badge: 'Saharanpur Local SEO',
    timeline: 'Monthly Plans',
    metric: 'Rank #1 in Saharanpur',
    image: '/images/blog-google-ranking.jpg',
    shortDesc:
      'Targeted local Google ranking campaigns for showrooms, colleges, coaching academies, and firms across Saharanpur and Western UP.',
    fullDesc:
      'Supported by our Saharanpur Corporate Office near Vijay Talkies, we help local companies capture top organic spots and Google Maps visibility for high-converting searches across Saharanpur district.',
    deliverables: [
      'Google Maps Map-Pack optimization for Saharanpur searchers',
      'Localized service pages tailored to Saharanpur & UP buyers',
      'Verified regional directories, schema & speed tuning',
      'Transparent monthly keyword ranking & lead report',
    ],
    tech: ['Google Business', 'Technical SEO', 'Google Search Console', 'GA4 Analytics'],
  },
  {
    id: 'seo-packages',
    group: 'website-seo',
    groupTitle: 'Website SEO',
    parentServiceId: 'website-seo',
    title: 'SEO Packages',
    icon: 'Package',
    badge: 'Flexible Monthly Plans',
    timeline: 'Ongoing / Monthly',
    metric: 'Local, Growth & National',
    image: '/images/blog-seo.jpg',
    shortDesc:
      'Clear Local SEO, Business Growth SEO, and E-Commerce SEO monthly packages with zero hidden fees and full Search Console reporting.',
    fullDesc:
      'Choose an SEO Package matched to your market scope—Local City Pack (Roorkee & Saharanpur), State/Regional Growth, or Competitive E-Commerce & Institutional SEO—complete with on-page work, backlinks, and monthly ranking reviews.',
    deliverables: [
      'Local SEO Plan: 10–15 local keywords + Google Business Profile focus',
      'Growth SEO Plan: 25+ keywords + monthly blog SEO & link building',
      'Enterprise / E-Commerce SEO: 50+ keywords, category & product schema',
      'Monthly PDF & live Search Console progress review calls',
    ],
    tech: ['Technical SEO', 'Google Search Console', 'GA4 Analytics', 'Google Business'],
  },

  // APPLICATION DEVELOPMENT (4)
  {
    id: 'web-application-development',
    group: 'application-development',
    groupTitle: 'Application Development',
    parentServiceId: 'application-development',
    title: 'Web Application Development',
    icon: 'Cpu',
    badge: 'Cloud Web Apps',
    timeline: '4–8 Weeks',
    metric: 'Browser-Based Scale',
    image: '/images/service-app-dev.jpg',
    shortDesc:
      'Interactive cloud web applications engineered with React.js, REST APIs, real-time dashboards, and role-based user access.',
    fullDesc:
      'Deliver full software capabilities straight inside every modern browser with zero installation—ideal for multi-branch ERPs, client portals, CRM workflows, booking engines, and admin analytics.',
    deliverables: [
      'Fast single-page React.js architecture with smooth state sync',
      'Secure JWT/role-based logins & RESTful API backends',
      'Exportable reports, real-time search & cloud database persistence',
      'Responsive UI tested cleanly across desktop, tablet & mobile browsers',
    ],
    tech: ['React.js', 'Node.js', 'MySQL', 'Cloud VPS & AWS'],
  },
  {
    id: 'android-app-development',
    group: 'application-development',
    groupTitle: 'Application Development',
    parentServiceId: 'application-development',
    title: 'Android App Development',
    icon: 'Smartphone',
    badge: 'Google Play Ready',
    timeline: '4–10 Weeks',
    metric: 'Fast Android UX',
    image: '/images/blog-app-dev.jpg',
    shortDesc:
      'Native and cross-platform Android mobile apps built for schools, e-commerce brands, delivery teams, and service businesses.',
    fullDesc:
      'Reach Android users across India with smooth mobile apps featuring biometric/OTP login, push notifications, offline caching, WhatsApp sharing, and seamless syncing with your existing web portal.',
    deliverables: [
      'Clean Material-inspired UI engineered for Android phones & tablets',
      'Firebase push notifications, OTP login & real-time cloud sync',
      'Payment gateway, PDF fee/invoice viewer & camera upload support',
      'Full Google Play Console publishing & release assistance',
    ],
    tech: ['Android Studio', 'React Native', 'Flutter', 'Firebase'],
  },
  {
    id: 'ios-app-development',
    group: 'application-development',
    groupTitle: 'Application Development',
    parentServiceId: 'application-development',
    title: 'iOS App Development',
    icon: 'Smartphone',
    badge: 'App Store Ready',
    timeline: '5–10 Weeks',
    metric: 'Polished Apple UX',
    image: '/images/blog-web-vs-mobile.jpg',
    shortDesc:
      'Smooth, reliable iOS applications built for iPhone and iPad with crisp typography, secure authentication, and App Store compliance.',
    fullDesc:
      'Our iOS App Development delivers responsive, fluid interfaces tailored to Apple Human Interface guidelines—keeping executives, parents, and premium buyers seamlessly connected on iPhone & iPad.',
    deliverables: [
      'Adaptive UI layout optimized for all modern iPhone & iPad screens',
      'APNs push notifications, Face ID readiness & secure API calls',
      'Shared backend synchronization with web admin & Android apps',
      'TestFlight beta testing & Apple App Store review compliance',
    ],
    tech: ['React Native', 'Flutter', 'Firebase', 'Figma'],
  },
  {
    id: 'cross-platform-app-development',
    group: 'application-development',
    groupTitle: 'Application Development',
    parentServiceId: 'application-development',
    title: 'Cross-Platform App Development',
    icon: 'MonitorSmartphone',
    badge: 'Android + iOS Codebase',
    timeline: '4–8 Weeks',
    metric: 'Launch Both Stores Faster',
    image: '/images/service-app-dev.jpg',
    shortDesc:
      'Cost-effective React Native and Flutter applications delivering native-grade speed on both Android and iOS from one unified codebase.',
    fullDesc:
      'Launch simultaneously on Google Play and the Apple App Store without doubling engineering budget. Our React Native and Flutter teams build smooth 60fps cross-platform apps backed by shared REST APIs.',
    deliverables: [
      'Single high-performance codebase targeting Android & iOS',
      'Push alerts, deep linking, analytics & offline data handling',
      'Unified API integration with your website & ERP backend',
      'Coordinated store deployment & post-launch version updates',
    ],
    tech: ['React Native', 'Flutter', 'Firebase', 'Node.js', 'Figma'],
  },
];

export const ALL_SERVICE_ITEMS = [...SERVICES, ...SUB_SERVICES];
