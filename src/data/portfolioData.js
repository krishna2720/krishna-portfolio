// Centralized data source. Edit here; components render from this file only.

export const profile = {
  name: "Krishna Agarwal",
  headline:
    "B.Tech CSE (2027) at JIIT Noida · Full-stack engineering, Agentic AI, RAG, and scalable systems.",
  email: "krishna.125766@gmail.com",
  phone: "+91 7455930282",
  location: "Noida / UP, India",
  photo: "/profile.jpeg",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "certifications", label: "Certs" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export const heroStats = [
  { icon: "🔥", value: 1800, suffix: "+", label: "Total DSA Problems Solved", sub: "Across competitive programming platforms" },
  { icon: "⚡", value: 1874, label: "LeetCode Knight", sub: "Peak rating | 950+ solved" },
  { icon: "🎯", value: 30, prefix: "Rank ", label: "GeeksforGeeks Institute", sub: "600+ solved" },
  { icon: "💻", value: 1223, label: "Codeforces Pupil", sub: "Peak rating" },
  { icon: "🎓", value: 8.03, decimals: 2, suffix: " / 10", label: "CGPA @ JIIT Noida", sub: "B.Tech CSE" },
  { icon: "📄", text: "IEEE IC3 2026", label: "Published Researcher", sub: "16th Int'l Conf. on Contemporary Computing" },
];

export const skills = [
  { title: "Languages", icon: "Code2", items: ["C++", "Python", "Java", "C", "JavaScript", "TypeScript", "SQL"] },
  { title: "AI Systems & Agentic Workflows", icon: "BrainCircuit", items: ["Agentic AI Systems", "RAG Architectures", "Vector Embeddings & Similarity Search", "Dynamic Tool/Function Calling", "Real-Time Response Streaming", "Prompt Engineering", "JSON Schema Validation", "LLM Integration APIs"] },
  { title: "Full-Stack Engineering", icon: "Layers", items: ["React.js", "Node.js", "Express.js", "REST APIs", "HTML5/CSS3", "Tailwind CSS"] },
  { title: "Databases & Vector Search", icon: "Database", items: ["MongoDB", "Redis", "MySQL", "Pinecone", "Qdrant (Vector DBs)"] },
  { title: "DevOps & CI/CD Pipelines", icon: "GitBranch", items: ["Git", "GitHub", "GitHub Actions", "CI/CD Pipelines", "Postman", "Playwright", "Vercel", "Render"] },
  { title: "Core CS Fundamentals", icon: "Cpu", items: ["Data Structures & Algorithms (1800+ Solved)", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export const projects = [
  {
    id: 1, tier: "flagship", category: "Backend",
    title: "Project Management Platform",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Dual-Token JWT", "RBAC", "Google Gemini API"],
    description: "Enterprise workspace with 34+ RESTful APIs, RBAC, Redis query caching, and automated subtask decomposition via Google Gemini API.",
    live: "https://project-management-platform-jade-ten.vercel.app/login",
     github: "https://github.com/krishna2720/Project-management-platform",
  },
  {
    id: 2, tier: "flagship", category: "Full-Stack",
    title: "Intelligent Alert Escalation System",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "React", "Dynamic JSON Rules Engine"],
    description: "Real-time fleet monitoring engine featuring a dynamic JSON-based rule engine, real-time background worker threads, and Redis TTL key expiration.",
    live: "https://intelligent-alert-escalation-system.vercel.app/",
     github: "https://github.com/krishna2720/intelligent-alert-escalation-system",

  },
  {
    id: 3, tier: "flagship", category: "AI/ML",
    title: "NexusChat PDF Knowledge Engine",
   stack: [
  "React.js",
  "FastAPI",
  "Python",
  "Retrieval-Augmented Generation (RAG)",
  "Google Gemini API",
  "Gemini Embeddings",
  "Qdrant",
  "Vector Search",
  "Semantic Search",
  "PyMuPDF",
  "Tailwind CSS",
  "REST APIs",
  "Vercel",
  "Render"
],
    description: "Built an AI-powered RAG PDF chatbot using React, FastAPI, Gemini Embeddings, and Qdrant. Enables semantic search, vector retrieval, and context-aware question answering from uploaded PDF documents.",
    github: "https://github.com/krishna2720/NexusAi-Pdf-Chatbot",
    live: "https://nexus-ai-pdf-chatbot.vercel.app/",
  },
  {
    id: 4, tier: "specialized", category: "AI/ML",
    title: "AirSense-AI (Major Project)",
    stack: ["Python", "Time-Series Forecasting", "Scikit-Learn", "Pandas", "NumPy"],
    description: "Air-quality forecasting system built on time-series modelling and classical ML pipelines.",
    github: "https://github.com/krishna2720/Major_Project_Airsense_Ai",
  },
  {
    id: 5, tier: "specialized", category: "AI/ML",
    title: "MOOC Multi-Subject Quick Revision / Quiz Hub",
    stack: ["Python", "Streamlit", "Pandas", "EdTech Utility Engine"],
    description: "Multi-subject quiz and quick-revision hub for MOOC exam preparation.",
    live: "https://exam-mooc.streamlit.app/", github: "https://github.com/krishna2720/quiz",
  },
  {
    id: 6, tier: "specialized", category: "Backend",
    title: "Hotel Management System",
    stack: ["Node.js", "Express.js", "MongoDB", "RESTful Architecture", "Mongoose"],
    description: "RESTful hotel operations backend with Mongoose data models.",
    github: "https://github.com/krishna2720/hotel-management-system",
  },
  {
    id: 7, tier: "specialized", category: "Full-Stack",
    title: "QuickSlot Real-Time Booking",
    stack: ["Node.js", "Express.js", "MongoDB", "Socket.io", "React", "Tailwind CSS"],
    description: "Real-time slot booking app with live availability updates over WebSockets.",
    live: "https://quickslot-real-time-booking-wheat.vercel.app/", github: "https://github.com/krishna2720/quickslot-real-time-booking",
  },
  {
    id: 8, tier: "specialized", category: "Full-Stack",
    title: "GFG Job Portal",
    stack: ["React", "Node.js", "Express.js", "Tailwind CSS", "REST APIs"],
    description: "Job listing and application portal with a React front end and REST API backend.",
    live: "https://gfg-job-portal.vercel.app/", github: "https://github.com/krishna2720/gfg-job-portal",
  },
  {
    id: 9, tier: "specialized", category: "Full-Stack",
    title: "Krishna Selection House Digital Storefront",
    stack: ["React", "Tailwind CSS", "Node.js", "Vercel"],
    description: "Digital storefront for a local retail business.",
    live: "https://krishna-selection-house.vercel.app/", github: "https://github.com/krishna2720/krishna-selection-house",
  },
  {
    id: 10, tier: "specialized", category: "Backend",
    title: "INE Product Price Tracker",
    stack: ["Playwright", "Node.js", "Express", "Supabase", "Cron-Job.org", "Vercel"],
    description: "Scheduled scraper that tracks product prices with Playwright and stores history in Supabase.",
    live: "https://ine-product-price-tracker-nine.vercel.app/", github: "https://github.com/krishna2720/ine-product-price-tracker",
  },
];

export const projectCategories = ["All", "Full-Stack", "Backend", "AI/ML"];

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering", period: "2023 - 2027",
    school: "Jaypee Institute of Information Technology (JIIT), Sector 62, Noida",
    score: "CGPA: 8.03 / 10",
    extra: "Coordinator @ Training & Placement Cell (TNP), JIIT Noida",
  },
  {
    degree: "Class XII (CBSE - PCM)", period: "2021 - 2022",
    school: "Priyanka Modern Sr. Sec. School, Dhampur", score: "Score: 95.3%",
    marksheet: "https://drive.google.com/file/d/1WbkiE5u6X4oI3yswuOhCZRZGDXr4bAyQ/view?usp=drivesdk",
  },
  {
    degree: "Class X (CBSE)", period: "2019 - 2020",
    school: "Priyanka Modern Sr. Sec. School, Dhampur", score: "Score: 89.2%",
    marksheet: "https://drive.google.com/file/d/1qoPfkU-pf1LZ9PpEK2PjhxUQIvmbEZv2/view?usp=drivesdk",
  },
];

export const research = {
  title: "Accepted Research Paper @ IEEE IC3 2026",
  venue: "16th International Conference on Contemporary Computing",
  pdf: "https://drive.google.com/file/d/1h9wrKbSFXqUkZe54cLEKAQ0yRQtTmSEo/view",
};

export const certifications = [
  { title: "HackerRank SQL (Advanced)", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/iframe/5b52317c2c1b" },
  { title: "HackerRank Software Engineering Intern", issuer: "HackerRank", url: "https://www.hackerrank.com/certificates/iframe/7c09f5c755fb" },
  { title: "21 Projects in 21 Days MERN Bootcamp", issuer: "Bootcamp", url: "https://drive.google.com/file/d/1rWphPYa5V3tsO9wwCPZrVP-BXRq4pWY7/view?usp=drivesdk" },
];

export const moocs = [
  { title: "Deep Learning for NLP", url: "https://drive.google.com/file/d/1MRATSqwfVGok0Nn0RhxA6i9VEgLnFsyQ/view?usp=drivesdk" },
  { title: "Generative AI for Computer Vision", url: "https://drive.google.com/file/d/1bwKjdagljJkH-goRttV3d76J6qjLer4R/view?usp=drivesdk" },
  { title: "Fundamentals of Generative AI & LLMs", url: "https://drive.google.com/file/d/1XmOoLRxCql5rOliPG8SlfRNnXIgT4BGX/view?usp=drivesdk" },
  { title: "Organizational Behavior", url: "https://drive.google.com/file/d/1rkOs9ulZpTXQmITsXlHzpQBrCacAbtW9/view?usp=drivesdk" },
  { title: "Power Electronics with Wide Bandgap Devices", url: "https://drive.google.com/file/d/111_joguG_jmh397oJ1FDvZ65h7jX-BKn/view?usp=drivesdk" },
];

export const codingProfiles = [
  { name: "Codolio Dashboard", stat: "All-platform dashboard", url: "https://codolio.com/profile/krish_27", color: "violet" },
  { name: "LeetCode", stat: "Knight | 1874 Peak | 950+ Solved", url: "https://leetcode.com/u/krishagarw819/", color: "amber" },
  { name: "Codeforces", stat: "Pupil | 1223 Peak", url: "https://codeforces.com/profile/krishna.125766", color: "cyan" },
  { name: "GeeksforGeeks", stat: "Institute Rank 30 | 600+ Solved", url: "https://www.geeksforgeeks.org/profile/krishnad6an?tab=overview", color: "emerald" },
  { name: "CodeChef", stat: "Contest profile", url: "https://www.codechef.com/users/blest_plant_91", color: "amber" },
  { name: "GitHub", stat: "krishna2720", url: "https://github.com/krishna2720", color: "violet" },
  { name: "LinkedIn", stat: "Krishna Agarwal", url: "https://www.linkedin.com/in/krishna-agarwal-a6a518321/", color: "cyan" },
];
