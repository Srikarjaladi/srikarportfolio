import type { Project, Experience, Achievement, Education, SkillCategory, TimelineEvent } from "@shared/schema";

export const projects: Project[] = [
  {
    id: "storysphere",
    name: "StorySphere AI",
    tagline: "The Journal That Thinks With You",
    type: "iOS App",
    tech: ["SwiftUI", "Firebase", "StoreKit 2", "AI/ML"],
    features: ["Voice journaling", "AI summaries", "Multilingual input", "Pro subscription"],
    metrics: {
      users: "100+",
      rating: "4.7⭐",
      subscribers: "6 Pro",
    },
    icon: "BookOpen",
    link: "https://apps.apple.com/us/app/storysphere-ai/id6745638907",
  },
  {
    id: "finquora",
    name: "Finquora",
    tagline: "A Global Stock Portfolio in Your Pocket",
    type: "iOS App",
    tech: ["SwiftUI", "Yahoo Finance API", "Technical Indicators"],
    features: ["Multi-country stocks", "Candlestick charts", "RSI, MACD, SMA", "News sentiment"],
    metrics: {
      custom: "Global Markets",
    },
    icon: "TrendingUp",
  },
  {
    id: "optionedge",
    name: "OptionEdge AI",
    tagline: "Backtesting for Everyone",
    type: "SaaS Web",
    tech: ["Python", "React", "NeonDB", "backtrader"],
    features: ["Strategy simulation", "Market orders", "Sharpe ratio", "Trade metrics"],
    metrics: {
      custom: "Institutional-grade",
    },
    icon: "LineChart",
  },
  {
    id: "nutritracker",
    name: "NutriTracker",
    tagline: "Your AI Health Buddy",
    type: "iOS App",
    tech: ["SwiftUI", "Firebase", "Computer Vision"],
    features: ["BMR/TDEE calc", "Food recognition", "Weight tracking", "Progress charts"],
    metrics: {
      custom: "Health-First",
    },
    icon: "Apple",
  },
  {
    id: "resumerocket",
    name: "ResumeRocket",
    tagline: "Your Career, Fast-Tracked",
    type: "SaaS",
    tech: ["React", "Node.js", "NeonDB", "Stripe"],
    features: ["JD matching", "Instant tailoring", "ATS optimization"],
    metrics: {
      users: "190",
      custom: "in 48 hours",
    },
    icon: "Rocket",
  },
  {
    id: "airesume",
    name: "AI Resume Generator",
    tagline: "Professional Resumes in Minutes",
    type: "Web App",
    tech: ["AI", "React", "TypeScript", "Modern UI"],
    features: ["AI-powered resume creation", "Professional templates", "Smart formatting", "Instant download"],
    metrics: {
      custom: "AI-Powered",
    },
    icon: "FileText",
    link: "https://airesume.tech",
  },
];

export const experiences: Experience[] = [
  {
    id: "treviant",
    company: "Treviant LLC",
    role: "Founder & Principal Technical Lead",
    duration: "2024 – Present",
    location: "Remote",
    highlights: [
      "Launched 5 products in 12 months across fintech, health, and productivity",
      "Reached 100+ paying/test users organically",
      "End-to-end ownership: design → code → deploy → market",
      "Implemented CI/CD pipelines and production DevOps",
    ],
    techStack: ["SwiftUI", "React", "Python", "Firebase", "NeonDB", "DigitalOcean"],
  },
  {
    id: "ucd",
    company: "University of Colorado Denver",
    role: "Graduate Research Assistant",
    duration: "2023 – 2024",
    location: "Denver, CO",
    highlights: [
      "Automated international admissions workflows, cutting processing time by 40%",
      "Streamlined backend with scripting + DevOps pipelines",
      "Bridged engineering and operations for non-technical teams",
    ],
    techStack: ["Python", "Automation", "DevOps", "Scripting"],
  },
  {
    id: "bofa",
    company: "Bank of America",
    role: "Sr. Technical Associate",
    duration: "2021 – 2022",
    location: "Hyderabad, India",
    highlights: [
      "Developed automation pipelines for data migration",
      "Integrated networking protocols and improved system reliability",
      "Enterprise-level compliance & security exposure",
    ],
    techStack: ["Python", "SQL", "Automation", "Networking"],
  },
  {
    id: "highradius",
    company: "HighRadius",
    role: "Product Marketing Analyst",
    duration: "2020 – 2021",
    location: "Hyderabad, India",
    highlights: [
      "Analyzed financial automation products and client onboarding",
      "Collaborated with product/engineering teams",
      "Aligned software with business cases",
    ],
    techStack: ["Product Analysis", "Client Relations", "Business Strategy"],
  },
];

export const achievements: Achievement[] = [
  {
    id: "olympiad",
    title: "National Engineering Olympiad",
    rank: "91",
    total: "75,000",
    description: "Nationwide rank in competitive engineering assessment",
  },
  {
    id: "code-gladiators",
    title: "Code Gladiators Semi-Finals",
    rank: "66",
    total: "3,150,000",
    description: "India's largest coding competition",
  },
  {
    id: "founder",
    title: "Treviant LLC Founder",
    rank: "5 Apps",
    total: "12 Months",
    description: "Built across fintech, health, and productivity",
  },
];

export const education: Education[] = [
  {
    id: "ucd-ms",
    institution: "University of Colorado Denver",
    degree: "M.S. in Computer Science",
    duration: "2022 – 2024",
    gpa: "3.87",
    focus: ["Data Engineering", "AI/ML", "Fullstack Development"],
  },
  {
    id: "srm-btech",
    institution: "SRM Institute of Science & Technology",
    degree: "B.Tech. in Computer Science",
    duration: "2016 – 2020",
    gpa: "N/A",
    focus: ["Software Engineering", "Competitive Coding", "Student Projects"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "engineering",
    name: "Engineering Superpowers",
    icon: "Code",
    skills: ["Python", "SwiftUI", "TypeScript", "React", "Node.js", "Flask", "Drizzle", "SQL"],
  },
  {
    id: "cloud",
    name: "Cloud/DevOps Arsenal",
    icon: "Cloud",
    skills: ["GCP", "AWS", "DigitalOcean", "Docker", "GitHub Actions", "CI/CD"],
  },
  {
    id: "quant",
    name: "Quantitative Wizardry",
    icon: "Calculator",
    skills: ["Backtesting", "Financial Models", "Sharpe Ratio", "Risk Analysis", "Algorithmic Trading"],
  },
  {
    id: "ai",
    name: "AI/ML Toolkit",
    icon: "Brain",
    skills: ["NLP", "FinBERT", "Sentiment Analysis", "Time-series Prediction", "Computer Vision"],
  },
  {
    id: "product",
    name: "Product & UI/UX",
    icon: "Palette",
    skills: ["SwiftUI Apps", "Design Thinking", "Cross-platform UX", "User Research"],
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "2017",
    year: "2017",
    title: "The Spark",
    icon: "Flame",
    description: "First exposure to serious coding during B.Tech. Built basic apps and felt the thrill of creation.",
  },
  {
    id: "2020",
    year: "2020",
    title: "Industry Lens",
    icon: "Briefcase",
    description: "At HighRadius, saw how tech and business connect. Sparked interest in product thinking.",
  },
  {
    id: "2021",
    year: "2021",
    title: "Banking Scale",
    icon: "Building2",
    description: "At Bank of America, worked on data migration and automation. Learned enterprise systems at massive scale.",
  },
  {
    id: "2023",
    year: "2023",
    title: "U.S. Leap",
    icon: "Plane",
    description: "Moved to Colorado for Master's. Balanced coursework, research, and Graduate Assistantship while automating admissions.",
  },
  {
    id: "2024",
    year: "2024",
    title: "The Entrepreneurial Shift",
    icon: "Rocket",
    description: "Founded Treviant LLC and launched multiple apps, starting with StorySphere AI.",
  },
  {
    id: "2025",
    year: "2025",
    title: "The Vision Expands",
    icon: "Globe",
    description: "Building Treviant into a brand of AI-powered decision-making tools for traders, students, travelers, and beyond.",
  },
];
