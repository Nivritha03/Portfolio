import { PATENT } from "@/constants/patent";

export const EXPERIENCE = [
  {
    id: 1,
    role: "Full Stack Development Intern (MERN)",
    company: "EduSkills Academy",
    location: "Virtual",
    period: "8 Weeks",
    description: [
      "Developed full-stack applications using React.js, Node.js, Express.js, MongoDB, and RESTful APIs.",
      "Built an e-commerce platform with user authentication, product management, and responsive UI using Redux Toolkit and Tailwind CSS."
    ]
  },
  {
    id: 2,
    role: "Full Stack Intern",
    company: "Webstack Academy",
    location: "Hyderabad, India",
    period: "Dec 2025 - Jan 2026",
    description: [
      "Built full-stack applications using React.js, Node.js, Express.js, and MongoDB with RESTful APIs.",
      "Worked on frontend performance and user experience through component-level improvements and backend integration.",
      "Developed full-stack web applications using the MERN stack and improved application performance and user experience by 20–30%."
    ]
  },
  {
    id: 3,
    role: "Machine Learning Intern",
    company: "Skillfied Mentor",
    location: "Hyderabad, India",
    period: "June - July 2025",
    description: [
      "Developed Python and Scikit-learn solutions on real-world datasets using feature engineering and model evaluation.",
      "Evaluated model performance and experimented with hyperparameter tuning to improve predictive results; achieved reported prediction-accuracy improvements of 12–18% through optimization."
    ]
  },
  {
    id: 4,
    role: "Data Analytics Virtual Experience",
    company: "Deloitte Australia (Forage)",
    location: "Virtual",
    period: "June 2025",
    description: [
      "Completed a job simulation focused on data cleaning, visualization, and business insights.",
      "Created Tableau dashboards from Excel data and delivered 3+ actionable insights."
    ]
  }
];

export const EDUCATION = [
  {
    institution: "Anurag University",
    degree: "B.Tech in Computer Science Engineering",
    period: "2023 – 2027",
    location: "Hyderabad, India",
    score: "CGPA: 8.67/10"
  },
  {
    institution: "Trividyaa Junior College",
    degree: "Higher Secondary / Class XII, TGBIE",
    period: "2021 – 2023",
    location: "Hyderabad, India",
    score: "CGPA: 9.48/10"
  },
  {
    institution: "Amrita Vidyalayam",
    degree: "Secondary School / Class X, CBSE",
    period: "2011 – 2021",
    location: "Hyderabad, India",
    score: "89%"
  }
];

export const ACHIEVEMENTS = [
  {
    id: "patent",
    category: "Patent",
    title: "Patent Filed – AI Virtual Professor",
    organization: PATENT.office,
    description: `${PATENT.title}. Application No: ${PATENT.applicationNumber} | Publication Date: ${PATENT.publicationDate}.`,
    url: PATENT.searchUrl,
    linkLabel: PATENT.searchLabel
  },
  {
    id: "hackathon-winner",
    category: "Competition",
    title: "National-Level Hackathon Winner",
    organization: "National Innovation Challenge",
    description: "Secured 1st place among 300+ participants for Qlik Cloud dashboards analyzing urban vehicle emissions."
  },
  {
    id: "ideathon",
    category: "Competition",
    title: "Ideathon Runner-Up",
    organization: "Inter-College Innovation Summit",
    description: "Achieved 2nd place for presenting an innovative and scalable solution to a real-world problem."
  },
  {
    id: "hackathon-finalist",
    category: "Competition",
    title: "Hackathon Finalist",
    organization: "Microsoft x Reskill & Adobe India",
    description: "Reached advanced rounds in Microsoft x Reskill and Adobe India Hackathons, including Top 9 in a GenAI Hackathon."
  },
  {
    id: "openai-nxtwave",
    category: "Recognition",
    title: "OpenAI Academy x NxtWave Buildathon",
    organization: "OpenAI Academy & NxtWave",
    description: "Selected at state level for innovation and technical problem-solving."
  },
  {
    id: "graphs-camp",
    category: "Selective Program",
    title: "Graphs Camp Selection",
    organization: "Codeforces Master Mentorship",
    description: "Selected among 80,000+ applicants in a highly competitive algorithmic program led by a Codeforces Master."
  },
  {
    id: "leadership-malai",
    category: "Leadership",
    title: "Vice President of Public Relations – MALAI",
    organization: "Machine Learning & AI Student Body",
    description: "Led publicity and outreach for 6+ technical events, including hackathons, workshops, and tech talks, scaling participation to 200+ students."
  },
  {
    id: "leadership-acm",
    category: "Leadership",
    title: "Technical Team Member – ACM Student Chapter",
    organization: "ACM Anurag University Chapter",
    description: "Helped organize technical events, coding sessions, and panel discussions for student developers."
  },
  {
    id: "nptel",
    category: "Certification",
    title: "NPTEL – Machine Learning",
    organization: "IIT / NPTEL",
    description: "Completed rigorous Machine Learning certification with a verified score of 53%."
  }
];

export const CERTIFICATIONS = [
  "AWS Cloud Practitioner Essentials",
  "Qlik Data Literacy",
  "CCNA: Enterprise Networking, Security, and Automation",
  "Machine Learning Onramp (MathWorks)",
  "Introduction to Modern AI",
  "Python Essentials (Cisco / Python Institute)",
  "Database and SQL",
  "Generative AI & LLM Foundations (Infosys, Microsoft, Udemy)",
  "MongoDB Certified Associate Developer Foundations"
];

