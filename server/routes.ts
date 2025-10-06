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
  // Projects
  if (message.includes("project") || message.includes("app") || message.includes("built")) {
    const projectList = projects.map(p => 
      `**${p.name}** - ${p.tagline}\n${p.metrics.users ? `${p.metrics.users} users` : p.metrics.custom || ""}`
    ).join("\n\n");
    return `I've built ${projects.length} major products:\n\n${projectList}\n\nWould you like to know more about any specific project?`;
  }

  // StorySphere
  if (message.includes("storysphere") || message.includes("journal")) {
    const project = projects.find(p => p.id === "storysphere");
    if (project) {
      return `**StorySphere AI** is my iOS journaling app with AI-powered features:\n\n✨ ${project.features.join("\n✨ ")}\n\nIt has ${project.metrics.users} active users with a ${project.metrics.rating} rating on the App Store!`;
    }
  }

  // Finquora
  if (message.includes("finquora") || message.includes("stock") || message.includes("finance")) {
    const project = projects.find(p => p.id === "finquora");
    if (project) {
      return `**Finquora** is my global stock portfolio app:\n\n📊 ${project.features.join("\n📊 ")}\n\nBuilt with ${project.tech.join(", ")}. It covers multiple markets: US, IN, UK, and JP!`;
    }
  }

  // Experience
  if (message.includes("experience") || message.includes("work") || message.includes("job")) {
    const exp = experiences.map(e => 
      `**${e.company}** - ${e.role} (${e.duration})\n${e.highlights[0]}`
    ).join("\n\n");
    return `Here's my professional experience:\n\n${exp}\n\nI'm currently the Founder of Treviant LLC, where I've launched 5 products in 12 months!`;
  }

  // Treviant
  if (message.includes("treviant") || message.includes("founder") || message.includes("company")) {
    const treviant = experiences.find(e => e.id === "treviant");
    if (treviant) {
      return `**Treviant LLC** is my company where I serve as Founder & Principal Technical Lead:\n\n🚀 ${treviant.highlights.join("\n🚀 ")}\n\nI handle everything from design to deployment!`;
    }
  }

  // Skills
  if (message.includes("skill") || message.includes("technology") || message.includes("tech stack")) {
    const skills = skillCategories.map(cat => 
      `**${cat.name}**: ${cat.skills.slice(0, 4).join(", ")}...`
    ).join("\n");
    return `My technical expertise spans ${skillCategories.length} major areas:\n\n${skills}\n\nI specialize in building full-stack applications with AI/ML integration!`;
  }

  // Achievements
  if (message.includes("achievement") || message.includes("award") || message.includes("rank")) {
    const achList = achievements.map(a => 
      `🏆 **${a.title}** - Ranked ${a.rank} out of ${a.total}`
    ).join("\n");
    return `Here are my key achievements:\n\n${achList}\n\nI've competed against millions and built products used by hundreds!`;
  }

  // Education
  if (message.includes("education") || message.includes("degree") || message.includes("university") || message.includes("college")) {
    const edu = education.map(e => 
      `**${e.institution}**\n${e.degree} (${e.duration})${e.gpa !== "N/A" ? `\nGPA: ${e.gpa}` : ""}\nFocus: ${e.focus.join(", ")}`
    ).join("\n\n");
    return `My educational background:\n\n${edu}`;
  }

  // Journey/Timeline
  if (message.includes("journey") || message.includes("story") || message.includes("timeline") || message.includes("path")) {
    const journey = timelineEvents.map(e => 
      `**${e.year} - ${e.title}**\n${e.description}`
    ).join("\n\n");
    return `Here's my journey from engineering to entrepreneurship:\n\n${journey}`;
  }

  // Contact
  if (message.includes("contact") || message.includes("email") || message.includes("reach") || message.includes("phone")) {
    return `📧 **Email**: srikarjaladi12@gmail.com\n📱 **Phone**: +1 (913) 762-3593\n\nYou can also find me on LinkedIn, GitHub, and the App Store. Feel free to reach out about opportunities, collaborations, or just to chat about tech!`;
  }

  // Background/About
  if (message.includes("who") || message.includes("about") || message.includes("background")) {
    return `I'm **Venkata Sai Srikar Jaladi**, a software engineer and entrepreneur at the intersection of AI, finance, and product design.\n\n💼 **Current**: Founder of Treviant LLC\n🎓 **Education**: M.S. Computer Science (GPA 3.87) from University of Colorado Denver\n🚀 **Focus**: Building AI-driven applications that simplify decision-making in money, health, and life\n\nI don't just build software—I build stories, tools, and systems that improve lives!`;
  }

  // Default
  return `I can help you learn about:\n\n• My **projects** (StorySphere, Finquora, OptionEdge, etc.)\n• My **experience** and work history\n• My **skills** and technical expertise\n• My **achievements** and rankings\n• My **education** background\n• My **journey** from engineer to entrepreneur\n• How to **contact** me\n\nWhat would you like to explore?`;
}
