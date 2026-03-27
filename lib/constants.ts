// ============================================
// PORTFOLIO DATA - Business Analyst Version
// ============================================

export const personalInfo = {
  name: "Alex Johnson",
  title: "Senior Business Analyst",
  tagline: "Transforming data into actionable insights that drive business growth",
  bio: `I'm a results-driven Business Analyst with 6+ years of experience bridging the gap between business stakeholders and technical teams.
  I specialize in data analysis, process optimization, and data visualization. With a background in both business and technology,
  I excel at translating complex requirements into clear, actionable solutions. My expertise includes SQL, Python, Tableau, and Agile methodologies,
  enabling me to deliver insights that directly impact revenue, efficiency, and user experience.`,
  email: "alex@example.com",
  location: "New York, NY",
  linkedin: "https://linkedin.com/in/alexjohnson",
  github: "https://github.com/alexjohnson",
  twitter: "https://twitter.com/alexjohnson",
  resumeUrl: "/resume.pdf",
};

export const stats = [
  { label: "Years Experience", value: 6, suffix: "+" },
  { label: "Projects Delivered", value: 45, suffix: "+" },
  { label: "Data Points Analyzed", value: 10, suffix: "M+" },
  { label: "Efficiency Improved", value: 30, suffix: "% avg" },
];

export const projects = [
  {
    id: 1,
    title: "Sales Analytics Dashboard",
    description: "Comprehensive Tableau dashboard tracking KPIs across 200+ stores with real-time data integration.",
    longDescription: "Led the design and implementation of an enterprise-grade analytics dashboard that consolidated sales data from 200+ retail locations. Built automated ETL pipelines using Python and SQL, reducing manual reporting time by 80%. The dashboard now serves as the primary decision-making tool for the executive leadership team.",
    techStack: ["Tableau", "SQL", "Python", "Snowflake", "AWS"],
    category: "Data Visualization",
    github: "https://github.com/example/sales-dashboard",
    live: "https://example.com/dashboard",
    image: "/images/project1.svg",
    featured: true,
  },
  {
    id: 2,
    title: "Customer Segmentation Model",
    description: "ML-powered customer clustering that increased targeted marketing ROI by 40%.",
    longDescription: "Developed a sophisticated customer segmentation model using K-means clustering and RFM analysis. The model identified 8 distinct customer personas, enabling personalized marketing campaigns. Results: 40% increase in marketing ROI, 25% improvement in customer retention, and $2M incremental revenue in the first year.",
    techStack: ["Python", "Scikit-learn", "Pandas", "SQL", "Power BI"],
    category: "Data Science",
    github: "https://github.com/example/segmentation",
    live: null,
    image: "/images/project2.svg",
    featured: true,
  },
  {
    id: 3,
    title: "Process Automation Framework",
    description: "Robotic Process Automation (RPA) solution that automated 50+ manual business processes.",
    longDescription: "Designed and implemented an RPA framework using UiPath to automate repetitive manual tasks across finance, HR, and operations departments. The solution automated 50+ processes, saving approximately 15,000 work hours annually and reducing human error by 95%.",
    techStack: ["UiPath", "VBA", "Python", "SQL Server"],
    category: "Process Optimization",
    github: "https://github.com/example/rpa-framework",
    live: null,
    image: "/images/project3.svg",
    featured: false,
  },
  {
    id: 4,
    title: "Financial Forecasting Tool",
    description: "Interactive Excel-based tool with Power Query integration for rolling forecasts and scenario modeling.",
    longDescription: "Created a sophisticated financial forecasting tool that replaced outdated spreadsheet models. The tool features dynamic scenario modeling, automated data refresh from multiple sources, and interactive what-if analysis. Reduced monthly close process from 5 days to 2 days and improved forecast accuracy by 30%.",
    techStack: ["Excel", "Power Query", "VBA", "Power BI", "DAX"],
    category: "Financial Analysis",
    github: null,
    live: null,
    image: "/images/project4.svg",
    featured: true,
  },
  {
    id: 5,
    title: "Market Entry Analysis",
    description: "Comprehensive TAM/SAM/SOM analysis for European market expansion with competitive intelligence.",
    longDescription: "Conducted end-to-end market analysis for European market expansion. Included TAM/SAM/SOM calculations, Porter's Five Forces analysis, competitor benchmarking, and regulatory compliance assessment. The analysis informed a $10M investment decision and identified 3 priority markets for phased entry.",
    techStack: ["Excel", "SPSS", "Tableau", "Qualtrics"],
    category: "Strategy & Research",
    github: null,
    live: null,
    image: "/images/project5.svg",
    featured: false,
  },
  {
    id: 6,
    title: "Supply Chain Optimization",
    description: "Network optimization model reducing logistics costs by 22% through route analytics.",
    longDescription: "Built a supply chain optimization model that analyzed 100K+ shipments across 50+ distribution centers. Used linear programming to optimize routing and warehouse utilization. Results: 22% reduction in logistics costs, 15% improvement in delivery times, and $5M annual savings.",
    techStack: ["Python", "PuLP", "SQL", "Power BI", "GIS"],
    category: "Operations",
    github: "https://github.com/example/supply-chain-opt",
    live: null,
    image: "/images/project6.svg",
    featured: true,
  },
];

export const skills = {
  "Data Analysis": [
    { name: "SQL (Advanced)", level: 95 },
    { name: "Python / Pandas / NumPy", level: 88 },
    { name: "Excel (Advanced/ Power Query)", level: 92 },
    { name: "R Programming", level: 75 },
    { name: "Statistical Analysis", level: 82 },
  ],
  "Visualization & BI": [
    { name: "Tableau", level: 90 },
    { name: "Power BI / DAX", level: 88 },
    { name: "Looker / Data Studio", level: 80 },
    { name: "Plotly / Dash", level: 75 },
    { name: "Excel Charts / PivotTables", level: 92 },
  ],
  "Business Intelligence": [
    { name: "Requirements Gathering", level: 94 },
    { name: "Process Mapping (BPMN)", level: 88 },
    { name: "Agile / Scrum", level: 90 },
    { name: "Stakeholder Management", level: 92 },
    { name: "A/B Testing", level: 80 },
  ],
  "Technical & Tools": [
    { name: "JIRA / Confluence", level: 90 },
    { name: "Git / GitHub", level: 78 },
    { name: "AWS / Snowflake", level: 75 },
    { name: "RPA (UiPath, Automation Anywhere)", level: 72 },
    { name: "ER/Studio, Visio", level: 85 },
  ],
};

export const experience = [
  {
    id: 1,
    company: "Global Finance Corp.",
    role: "Senior Business Analyst",
    location: "New York, NY",
    startDate: "2021-06",
    endDate: "Present",
    description: "Lead BA for enterprise data warehousing initiative. Collaborate with C-suite executives to define strategic KPIs and drive data-driven decision making across 3 business units.",
    highlights: [
      "Delivered $15M cost savings through process optimization and automation initiatives",
      "Led cross-functional team of 12 to implement enterprise BI platform serving 500+ users",
      "Built predictive churn model improving retention by 18%",
      "Mentored 4 junior analysts; established best practices and governance framework",
    ],
  },
  {
    id: 2,
    company: "TechStart Inc.",
    role: "Business Analyst",
    location: "Austin, TX",
    startDate: "2019-01",
    endDate: "2021-05",
    description: "First Business Analyst hire in fast-growing SaaS startup. Built analytics capability from ground up and defined product analytics strategy.",
    highlights: [
      "Implemented product analytics from scratch using Mixpanel and Amplitude, enabling data-driven product decisions",
      "Created automated reporting system saving 30 hours/week in manual work",
      "Analyzed user funnels identifying 3 key drop-off points; fixes increased conversion by 25%",
      "Defined OKR framework adopted company-wide",
    ],
  },
  {
    id: 3,
    company: "Retail Giant Ltd.",
    role: "Junior Business Analyst",
    location: "Chicago, IL",
    startDate: "2018-06",
    endDate: "2018-12",
    description: "Supported merchandising and supply chain teams with ad-hoc analysis and reporting. Built foundation in retail analytics and operations.",
    highlights: [
      "Analyzed 2M+ transaction dataset to identify top-selling product combinations",
      "Created Excel-based inventory aging tool adopted by 50+ store managers",
      "Supported pricing strategy analysis leading to 3% margin improvement",
      "Built dashboards for weekly sales reviews attended by VP-level executives",
    ],
  },
];

export const education = [
  {
    id: 1,
    institution: "University of Pennsylvania",
    degree: "Master of Business Administration (MBA)",
    field: "Business Analytics",
    startDate: "2016-09",
    endDate: "2018-05",
    gpa: "3.8/4.0",
    highlights: [
      "Concentration in Business Analytics & Big Data",
      "Capstone: Predictive Analytics for Supply Chain",
      "President, Data Analytics Club",
      "MBA Scholarship recipient",
    ],
  },
  {
    id: 2,
    institution: "University of Michigan",
    degree: "Bachelor of Business Administration",
    field: "Finance & Information Systems",
    startDate: "2012-09",
    endDate: "2016-05",
    gpa: "3.6/4.0",
    highlights: [
      "Magna Cum Laude",
      "Major in Finance, Minor in Computer Science",
      "Ross School of Business Dean's List",
      "Investment Banking Case Competition Winner",
    ],
  },
];

export const certifications = [
  {
    id: 1,
    name: "Certified Business Analysis Professional (CBAP)",
    issuer: "IIBA",
    year: "2023",
  },
  {
    id: 2,
    name: "Tableau Desktop Certified Associate",
    issuer: "Tableau",
    year: "2022",
  },
  {
    id: 3,
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    year: "2021",
  },
];

export const testimonials = [
  {
    id: 1,
    author: "Jennifer Walsh",
    role: "VP of Operations",
    company: "Global Finance Corp.",
    avatar: "/images/avatar1.svg",
    avatarFallback: "JW",
    quote: "Alex transformed our data capabilities from reactive reporting to predictive analytics. Their ability to understand both the business and technical aspects is rare. The dashboards Alex built are now the backbone of our weekly executive meetings.",
  },
  {
    id: 2,
    author: "David Park",
    role: "Chief Technology Officer",
    company: "TechStart Inc.",
    avatar: "/images/avatar2.svg",
    avatarFallback: "DP",
    quote: "Hiring Alex was a turning point for our product team. They established analytics rigor and helped us build a data culture. The insights Alex delivered directly influenced our product roadmap and led to a 30% increase in user engagement.",
  },
  {
    id: 3,
    author: "Maria Santos",
    role: "Director of Merchandising",
    company: "Retail Giant Ltd.",
    avatar: "/images/avatar3.svg",
    avatarFallback: "MS",
    quote: "Alex has an incredible knack for turning messy data into clear, actionable insights. Their analysis of our inventory data saved us millions in dead stock. The tools Alex built are still used daily by our team years later.",
  },
];

export const socialLinks = [
  {
    id: 1,
    name: "LinkedIn",
    url: "https://linkedin.com/in/alexjohnson",
    icon: "linkedin",
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://github.com/alexjohnson",
    icon: "github",
  },
  {
    id: 3,
    name: "Twitter",
    url: "https://twitter.com/alexjohnson",
    icon: "twitter",
  },
  {
    id: 4,
    name: "Email",
    url: "mailto:alex@example.com",
    icon: "mail",
  },
];
