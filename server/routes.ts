import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { projects, experiences, achievements, education, skillCategories, timelineEvents } from "../client/src/data/resume-data";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = generateChatbotResponse(message.toLowerCase());
      
      return res.json({ 
        message: response,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Chatbot error:", error);
      return res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      // In a real app, you would send an email or store in database
      console.log("Contact form submission:", validatedData);
      
      return res.json({ 
        success: true,
        message: "Thank you for reaching out! I'll get back to you soon."
      });
    } catch (error) {
      console.error("Contact form error:", error);
      return res.status(400).json({ error: "Invalid form data" });
    }
  });

  // Resume data endpoints for API access
  app.get("/api/resume/projects", (req, res) => {
    res.json(projects);
  });

  app.get("/api/resume/experience", (req, res) => {
    res.json(experiences);
  });

  app.get("/api/resume/skills", (req, res) => {
    res.json(skillCategories);
  });

  app.get("/api/resume/achievements", (req, res) => {
    res.json(achievements);
  });

  app.get("/api/resume/education", (req, res) => {
    res.json(education);
  });

  const httpServer = createServer(app);

  return httpServer;
}

function generateChatbotResponse(message: string): string {
  // GPA
  if (message.includes("gpa") || message.includes("grade")) {
    const ms = education.find(e => e.id === "ucd-ms");
    if (ms) {
      return `Srikar graduated with a **GPA of ${ms.gpa}** from the University of Colorado Denver, where he earned his M.S. in Computer Science. His focus areas included ${ms.focus.join(", ")}. It's a testament to his dedication to academic excellence while balancing work as a Graduate Research Assistant!`;
    }
  }

  // Projects
  if (message.includes("project") || message.includes("app") || message.includes("built")) {
    const projectList = projects.map(p => {
      const linkText = p.link ? `\n🔗 [View ${p.name}](${p.link})` : '';
      return `**${p.name}** - ${p.tagline}\n${p.metrics.users ? `${p.metrics.users} users` : p.metrics.custom || ""}${linkText}`;
    }).join("\n\n");
    return `Great question! Srikar has built ${projects.length} major products:\n\n${projectList}\n\nWould you like to know more details about any specific project?`;
  }

  // StorySphere
  if (message.includes("storysphere") || message.includes("journal")) {
    const project = projects.find(p => p.id === "storysphere");
    if (project) {
      const link = project.link ? `\n\n🔗 [Download on the App Store](${project.link})` : '';
      return `**StorySphere AI** is Srikar's iOS journaling app with AI-powered features:\n\n✨ ${project.features.join("\n✨ ")}\n\nIt has ${project.metrics.users} active users with a ${project.metrics.rating} rating on the App Store!${link}`;
    }
  }

  // AI Resume Generator
  if (message.includes("resume") && (message.includes("generator") || message.includes("ai"))) {
    const project = projects.find(p => p.id === "airesume");
    if (project) {
      const link = project.link ? `\n\n🔗 [Try AI Resume Generator](${project.link})` : '';
      return `**AI Resume Generator** is one of Srikar's latest projects:\n\n✨ ${project.features.join("\n✨ ")}\n\nBuilt with ${project.tech.join(", ")}, it has helped ${project.metrics.users} professionals create polished resumes in minutes using AI!${link}`;
    }
  }

  // Finquora
  if (message.includes("finquora") || message.includes("stock") || message.includes("finance")) {
    const project = projects.find(p => p.id === "finquora");
    if (project) {
      return `**Finquora** is Srikar's global stock portfolio app:\n\n📊 ${project.features.join("\n📊 ")}\n\nBuilt with ${project.tech.join(", ")}. It covers multiple markets: US, IN, UK, and JP!`;
    }
  }

  // Experience
  if (message.includes("experience") || message.includes("work") || message.includes("job")) {
    const exp = experiences.map(e => 
      `**${e.company}** - ${e.role} (${e.duration})\n${e.highlights[0]}`
    ).join("\n\n");
    return `Here's Srikar's professional experience:\n\n${exp}\n\nHe's currently the Founder of Treviant LLC, where he's launched 5 products in 12 months!`;
  }

  // Treviant
  if (message.includes("treviant") || message.includes("founder") || (message.includes("company") && message.includes("story"))) {
    const treviant = experiences.find(e => e.id === "treviant");
    if (treviant) {
      return `**Treviant LLC** is Srikar's company where he serves as Founder & Principal Technical Lead.\n\n**The Story:**\nAfter years of working in corporate roles at Bank of America and HighRadius, Srikar realized he wanted to build products that directly impact people's lives. In 2024, he founded **Treviant LLC** — a creative lab where ideas turn into AI-driven applications.\n\nThe journey started with **StorySphere AI**, his first iOS journaling app. From there, he launched 5 products in 12 months across fintech, health, and productivity:\n\n🚀 ${treviant.highlights.join("\n🚀 ")}\n\nTreviant represents his vision: building tools that simplify decision-making in money, health, and life. He handles everything from design to deployment, turning concepts into real products used by hundreds of people.\n\n🔗 [Visit Treviant LLC](https://treviantco.com)`;
    }
  }
  
  // Company (without story keyword)
  if (message.includes("company") && !message.includes("story")) {
    const treviant = experiences.find(e => e.id === "treviant");
    if (treviant) {
      return `**Treviant LLC** is Srikar's company where he serves as Founder & Principal Technical Lead:\n\n🚀 ${treviant.highlights.join("\n🚀 ")}\n\nHe handles everything from design to deployment!\n\n🔗 [Visit Treviant LLC](https://treviantco.com)`;
    }
  }

  // Skills
  if (message.includes("skill") || message.includes("technology") || message.includes("tech stack")) {
    const skills = skillCategories.map(cat => 
      `**${cat.name}**: ${cat.skills.slice(0, 4).join(", ")}...`
    ).join("\n");
    return `Srikar's technical expertise spans ${skillCategories.length} major areas:\n\n${skills}\n\nHe specializes in building full-stack applications with AI/ML integration!`;
  }

  // Achievements
  if (message.includes("achievement") || message.includes("award") || message.includes("rank")) {
    const achList = achievements.map(a => 
      `🏆 **${a.title}** - Ranked ${a.rank} out of ${a.total}`
    ).join("\n");
    return `Here are Srikar's key achievements:\n\n${achList}\n\nHe's competed against millions and built products used by hundreds!`;
  }

  // Education
  if (message.includes("education") || message.includes("degree") || message.includes("university") || message.includes("college")) {
    const edu = education.map(e => 
      `**${e.institution}**\n${e.degree} (${e.duration})${e.gpa !== "N/A" ? `\nGPA: ${e.gpa}` : ""}\nFocus: ${e.focus.join(", ")}`
    ).join("\n\n");
    return `Srikar's educational background:\n\n${edu}`;
  }

  // Journey/Timeline
  if (message.includes("journey") || message.includes("story") || message.includes("timeline") || message.includes("path")) {
    const journey = timelineEvents.map(e => 
      `**${e.year} - ${e.title}**\n${e.description}`
    ).join("\n\n");
    return `Here's Srikar's journey from engineering to entrepreneurship:\n\n${journey}`;
  }

  // Contact
  if (message.includes("contact") || message.includes("email") || message.includes("reach") || message.includes("phone")) {
    return `You can reach Srikar through:\n\n📧 **Email**: srikarjaladi12@gmail.com\n📱 **Phone**: +1 (913) 762-3593\n\nHe's also on LinkedIn, GitHub, and the App Store. Feel free to reach out about opportunities, collaborations, or just to chat about tech!`;
  }

  // Background/About
  if (message.includes("who") || message.includes("about") || message.includes("background")) {
    return `**Venkata Sai Srikar Jaladi** is a software engineer and entrepreneur at the intersection of AI, finance, and product design.\n\n💼 **Current**: Founder of Treviant LLC\n🎓 **Education**: M.S. Computer Science (GPA 3.87) from University of Colorado Denver\n🚀 **Focus**: Building AI-driven applications that simplify decision-making in money, health, and life\n\nHe doesn't just build software—he builds stories, tools, and systems that improve lives!`;
  }

  // Fallback response with contact information
  const isQuestion = message.includes("?") || message.includes("what") || message.includes("how") || message.includes("why") || message.includes("when") || message.includes("where") || message.includes("who");
  
  if (isQuestion) {
    return `That's a very good question! I don't have specific information about that in my knowledge base.\n\nPlease feel free to reach out to Srikar directly:\n\n📧 **Email**: srikarjaladi12@gmail.com\n📱 **Phone**: +1 (913) 762-3593\n\nHe'd be happy to answer your question personally!`;
  }

  // Default
  return `I can help you learn about:\n\n• Srikar's **projects** (StorySphere, Finquora, OptionEdge, AI Resume Generator, etc.)\n• His **company story** (Treviant LLC)\n• His **experience** and work history\n• His **skills** and technical expertise\n• His **achievements** and rankings\n• His **education** background (including GPA)\n• His **journey** from engineer to entrepreneur\n• How to **contact** him\n\nWhat would you like to explore?`;
}
