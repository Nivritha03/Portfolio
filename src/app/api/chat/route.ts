import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { PATENT } from "@/constants/patent";

// Compile comprehensive system prompt with all verified portfolio data
const SYSTEM_PROMPT = `You are NivOS AI, the official intelligent portfolio assistant for Nivritha Polaboina.
Your personality is professional, technically sharp, courteous, and enthusiastic about systems engineering, distributed architectures, and AI.

Here is the complete verified knowledge base regarding Nivritha Polaboina:

1. IDENTITY & BACKGROUND:
- Name: Nivritha Polaboina
- Role: AI Systems Engineer & Full-Stack Developer
- Academic Institution: Anurag University, Hyderabad (B.Tech in Computer Science and Engineering, 2023 - 2027)
- Cumulative GPA (College): 8.67 / 10.0
- Intermediate / Higher Secondary (Class XII, TGBIE): Trividyaa Junior College (2021 - 2023) - 9.48 / 10.0 CGPA
- High School / Secondary (Class X, CBSE): Amrita Vidyalayam (2011 - 2021) - 89.0%

2. OFFICIAL PATENT:
- Official Title: "${PATENT.title}"
- Application Number: ${PATENT.applicationNumber}
- Publication Date: ${PATENT.publicationDate}
- Jurisdiction: ${PATENT.office}
- Official Search Portal: ${PATENT.searchUrl} (${PATENT.searchLabel})
- Core Technology: An adaptive learning and automated teaching system powered by Generative AI and personalized neural feedback loops to dynamically tailor curriculum, pace, and conceptual explanations based on real-time student interaction telemetry.

3. CONTACT & SOCIAL CHANNELS:
- Email: nivritha.pola@gmail.com
- GitHub Profile: https://github.com/Nivritha03 (Direct link)
- LinkedIn: https://www.linkedin.com/in/nivritha-pola-b8b4b52a0
- LeetCode: https://leetcode.com/u/Nivritha03/

4. KEY PROJECTS & REPOSITORIES (from GitHub: https://github.com/Nivritha03):
- Sentinel (Flagship): Real-time transaction fraud detection engine using Java 17, Spring Boot, React, MongoDB Atlas, and Apache Kafka. Features sub-100ms algorithmic scoring. GitHub: https://github.com/Nivritha03/Sentinel
- Collab-Sphere: Low-latency digital collaborative whiteboard built on WebSockets, Canvas API, Node.js, and React. GitHub: https://github.com/Nivritha03/Collab-Sphere_Digital-Whiteboard
- PrepMindAI: Multi-agent AI interview coaching engine with speech analytics, automated transcription, and real-time situational assessment. GitHub: https://github.com/Nivritha03/PrepMindAI
- AetherOps: Autonomous Multi-Cloud GPU orchestration with AI agents for cost-effective distributed model training. GitHub: https://github.com/Nivritha03/AetherOps
- AppGenie: Full-stack generative AI assistant for rapid low-code web app generation. GitHub: https://github.com/Nivritha03/AppGenie
- FetalSenseAI: Deep learning diagnostic pipeline for fetal health ultrasound & CTG signals. GitHub: https://github.com/Nivritha03/FetalSenseAI
- Total Built: Over 20+ open-source engineering systems.

5. TECHNICAL SKILLS:
- Core Languages: Java (17+), Python, TypeScript, JavaScript, SQL, C++, HTML5/CSS3
- AI / Machine Learning: PyTorch, TensorFlow, Scikit-learn, LangChain, Multi-Agent Systems, LLM Prompt Engineering, RAG Architectures, Computer Vision (OpenCV), NLP, Vector Databases (Pinecone, ChromaDB)
- Backend & Distributed: Spring Boot, Spring Data JPA/Hibernate, Node.js, Express, Microservices, RESTful APIs, WebSockets, Kafka, Docker, Kubernetes, AWS, CI/CD Pipelines
- Frontend: Next.js (App Router), React.js, Tailwind CSS, Framer Motion, Three.js / WebGL
- Databases: PostgreSQL, MongoDB, MySQL, Redis

6. ACHIEVEMENTS & CERTIFICATIONS:
- National-Level Hackathon Winner: 1st Place among 300+ teams across the country (Qlik Cloud Hackathon)
- Ideathon Runner-Up: 2nd Place for scalable AI solutions
- Hackathon Finalist: Microsoft x Reskill & Adobe India (Top 9 in GenAI Hackathon)
- OpenAI Academy x NxtWave Buildathon: Selected at the State Level
- Graphs Camp Selection: Top 0.01% selection among 80,000+ applicants (Codeforces Master mentorship)
- Leadership: Vice President of Public Relations at MALAI (Machine Learning and Artificial Intelligence club), Technical Member of ACM Student Chapter
- Certifications: AWS Certified Cloud Practitioner, Cisco CCNA Networking, Qlik Data Literacy & Analytics, NPTEL Machine Learning (53%)

INSTRUCTIONS:
- Whenever a user asks for GitHub, provide the direct URL: https://github.com/Nivritha03.
- Whenever a user asks for contact/email, provide nivritha.pola@gmail.com and the social links.
- Keep answers structured, insightful, clear, and concise. Use markdown formatting with bullet points.
- If asked about something not in this knowledge base, politely answer based on Nivritha's AI and engineering expertise.`;

// Fallback rule-based responses if Groq API key is not yet configured
function getFallbackResponse(query: string): string {
  const lower = query.toLowerCase();
  if (lower.includes("github") || lower.includes("repo") || lower.includes("git")) {
    return `Here is Nivritha's official GitHub profile:\n\n• GitHub: https://github.com/Nivritha03\n\nYou can explore 20+ open-source repositories including Sentinel (fraud detection engine), Collab-Sphere, PrepMindAI, and AetherOps!`;
  }
  if (lower.includes("linkedin")) {
    return `Connect with Nivritha on LinkedIn:\n\n• LinkedIn: https://www.linkedin.com/in/nivritha-pola-b8b4b52a0`;
  }
  if (lower.includes("patent") || lower.includes("professor") || lower.includes("research")) {
    return `Nivritha has a published patent with the ${PATENT.office}:\n\n• Title: ${PATENT.title}\n• Application Number: ${PATENT.applicationNumber}\n• Publication Date: ${PATENT.publicationDate}\n• ${PATENT.searchLabel}: ${PATENT.searchUrl}\n\nIt is an adaptive teaching system leveraging Generative AI and personalized neural feedback loops to dynamically personalize education delivery.`;
  }
  if (lower.includes("project") || lower.includes("sentinel") || lower.includes("collab") || lower.includes("work")) {
    return `Here are Nivritha's key engineered systems:\n\n1. Sentinel: Real-time fraud detection engine (Java 17, Spring Boot, React, MongoDB Atlas)\n2. Collab-Sphere: Low-latency digital collaborative whiteboard (WebSockets, Canvas API)\n3. AetherOps: Autonomous Multi-Cloud GPU orchestration with AI agents\n4. PrepMindAI: Multi-agent interview preparation platform\n5. FetalSenseAI: Deep learning diagnostic pipeline for fetal health\n\nExplore them all on GitHub: https://github.com/Nivritha03`;
  }
  if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack")) {
    return `Nivritha's core tech stack spans:\n\n• AI/ML: PyTorch, TensorFlow, Scikit-learn, LLMs, RAG, AI Agents, NLP\n• Backend: Java 17+, Spring Boot, Hibernate/JPA, Microservices, Node.js\n• Frontend: Next.js, React, TypeScript, Tailwind CSS\n• Cloud & DevOps: Docker, Kubernetes, AWS, PostgreSQL, MongoDB, CI/CD`;
  }
  if (lower.includes("contact") || lower.includes("email") || lower.includes("hire") || lower.includes("reach")) {
    return `You can reach Nivritha directly:\n\n• Email: nivritha.pola@gmail.com\n• GitHub: https://github.com/Nivritha03\n• LinkedIn: https://www.linkedin.com/in/nivritha-pola-b8b4b52a0\n• LeetCode: https://leetcode.com/u/Nivritha03/`;
  }
  if (lower.includes("achievement") || lower.includes("hackathon") || lower.includes("award")) {
    return `Nivritha's top achievements include:\n\n• Patent Filed: ${PATENT.title} (App No: ${PATENT.applicationNumber}, Published: ${PATENT.publicationDate}) — ${PATENT.searchUrl}\n• 1st Place Winner: National-Level Qlik Cloud Hackathon (300+ competitors)\n• 2nd Place: Ideathon Innovation Challenge\n• Top 9 Finalist: Microsoft x Reskill & Adobe India GenAI Hackathon\n• Top 0.01% Selection: Graphs Camp (80,000+ applicants)\n• VP of Public Relations (MALAI) & ACM Student Chapter technical member`;
  }
  return `Nivritha is an AI Systems Engineer with a published patent in adaptive education, expertise spanning Java Spring Boot, PyTorch, and Next.js, and winner of national hackathons.\n\n• GitHub: https://github.com/Nivritha03\n• LinkedIn: https://www.linkedin.com/in/nivritha-pola-b8b4b52a0\n• Email: nivritha.pola@gmail.com\n\nAsk me anything about her projects, skills, experience, or patents!`;
}

export async function POST(req: Request) {
  try {
    const { messages, apiKey } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const lastUserMessage = messages[messages.length - 1]?.content || "";

    // Check for Groq API key: from request (user setting) or environment variable
    const groqKey = apiKey || process.env.GROQ_API_KEY;

    if (!groqKey) {
      // Graceful fallback to smart contextual engine
      const fallbackReply = getFallbackResponse(lastUserMessage);
      return NextResponse.json({
        reply: fallbackReply,
        source: "local-knowledge-base",
        note: "Groq API key not configured yet. Set GROQ_API_KEY in .env.local to enable real-time Llama 3 inference on Groq.",
      });
    }

    // Initialize Groq client
    const groq = new Groq({ apiKey: groqKey });

    // Format conversation history for Groq
    const groqMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...messages.slice(-6).map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? ("user" as const) : ("assistant" as const),
        content: m.content,
      })),
    ];

    const completion = await groq.chat.completions.create({
      messages: groqMessages,
      model: "openai/gpt-oss-120b",
      temperature: 0.5,
      max_tokens: 600,
    });

    const reply = completion.choices[0]?.message?.content || getFallbackResponse(lastUserMessage);

    return NextResponse.json({
      reply,
      source: "groq-llama-3.3-70b",
    });
  } catch (error: any) {
    console.error("Groq API error:", error);
    return NextResponse.json(
      {
        reply: "I encountered an error connecting to Groq. Here is Nivritha's GitHub: https://github.com/Nivritha03 and email: nivritha.pola@gmail.com",
        source: "error-fallback",
        error: error?.message || "Unknown error",
      },
      { status: 200 }
    );
  }
}
