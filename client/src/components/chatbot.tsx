import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, experiences, achievements, education, skillCategories, timelineEvents } from "@/data/resume-data";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "👋 Hi! I'm Srikar's AI assistant. I can tell you about his experience, projects, skills, education, and achievements. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Projects
    if (lowerMessage.includes("project") || lowerMessage.includes("app") || lowerMessage.includes("built")) {
      const projectList = projects.map(p => 
        `**${p.name}** - ${p.tagline}\n${p.metrics.users ? `${p.metrics.users} users` : p.metrics.custom || ""}`
      ).join("\n\n");
      return `I've built ${projects.length} major products:\n\n${projectList}\n\nWould you like to know more about any specific project?`;
    }

    // StorySphere
    if (lowerMessage.includes("storysphere") || lowerMessage.includes("journal")) {
      const project = projects.find(p => p.id === "storysphere");
      return `**StorySphere AI** is my iOS journaling app with AI-powered features:\n\n✨ ${project?.features.join("\n✨ ")}\n\nIt has ${project?.metrics.users} active users with a ${project?.metrics.rating} rating on the App Store!`;
    }

    // Finquora
    if (lowerMessage.includes("finquora") || lowerMessage.includes("stock") || lowerMessage.includes("finance")) {
      const project = projects.find(p => p.id === "finquora");
      return `**Finquora** is my global stock portfolio app:\n\n📊 ${project?.features.join("\n📊 ")}\n\nBuilt with ${project?.tech.join(", ")}. It covers multiple markets: US, IN, UK, and JP!`;
    }

    // Experience
    if (lowerMessage.includes("experience") || lowerMessage.includes("work") || lowerMessage.includes("job")) {
      const exp = experiences.map(e => 
        `**${e.company}** - ${e.role} (${e.duration})\n${e.highlights[0]}`
      ).join("\n\n");
      return `Here's my professional experience:\n\n${exp}\n\nI'm currently the Founder of Treviant LLC, where I've launched 5 products in 12 months!`;
    }

    // Treviant
    if (lowerMessage.includes("treviant") || lowerMessage.includes("founder") || lowerMessage.includes("company")) {
      const treviant = experiences.find(e => e.id === "treviant");
      return `**Treviant LLC** is my company where I serve as Founder & Principal Technical Lead:\n\n🚀 ${treviant?.highlights.join("\n🚀 ")}\n\nI handle everything from design to deployment!`;
    }

    // Skills
    if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech stack")) {
      const skills = skillCategories.map(cat => 
        `**${cat.name}**: ${cat.skills.slice(0, 4).join(", ")}...`
      ).join("\n");
      return `My technical expertise spans ${skillCategories.length} major areas:\n\n${skills}\n\nI specialize in building full-stack applications with AI/ML integration!`;
    }

    // Achievements
    if (lowerMessage.includes("achievement") || lowerMessage.includes("award") || lowerMessage.includes("rank")) {
      const achList = achievements.map(a => 
        `🏆 **${a.title}** - Ranked ${a.rank} out of ${a.total}`
      ).join("\n");
      return `Here are my key achievements:\n\n${achList}\n\nI've competed against millions and built products used by hundreds!`;
    }

    // Education
    if (lowerMessage.includes("education") || lowerMessage.includes("degree") || lowerMessage.includes("university") || lowerMessage.includes("college")) {
      const edu = education.map(e => 
        `**${e.institution}**\n${e.degree} (${e.duration})${e.gpa !== "N/A" ? `\nGPA: ${e.gpa}` : ""}\nFocus: ${e.focus.join(", ")}`
      ).join("\n\n");
      return `My educational background:\n\n${edu}`;
    }

    // Journey/Timeline
    if (lowerMessage.includes("journey") || lowerMessage.includes("story") || lowerMessage.includes("timeline") || lowerMessage.includes("path")) {
      const journey = timelineEvents.map(e => 
        `**${e.year} - ${e.title}**\n${e.description}`
      ).join("\n\n");
      return `Here's my journey from engineering to entrepreneurship:\n\n${journey}`;
    }

    // Contact
    if (lowerMessage.includes("contact") || lowerMessage.includes("email") || lowerMessage.includes("reach") || lowerMessage.includes("phone")) {
      return `📧 **Email**: srikarjaladi12@gmail.com\n📱 **Phone**: +1 (913) 762-3593\n\nYou can also find me on LinkedIn, GitHub, and the App Store. Feel free to reach out about opportunities, collaborations, or just to chat about tech!`;
    }

    // Background/About
    if (lowerMessage.includes("who") || lowerMessage.includes("about") || lowerMessage.includes("background")) {
      return `I'm **Venkata Sai Srikar Jaladi**, a software engineer and entrepreneur at the intersection of AI, finance, and product design.\n\n💼 **Current**: Founder of Treviant LLC\n🎓 **Education**: M.S. Computer Science (GPA 3.87) from University of Colorado Denver\n🚀 **Focus**: Building AI-driven applications that simplify decision-making in money, health, and life\n\nI don't just build software—I build stories, tools, and systems that improve lives!`;
    }

    // Default
    return `I can help you learn about:\n\n• My **projects** (StorySphere, Finquora, OptionEdge, etc.)\n• My **experience** and work history\n• My **skills** and technical expertise\n• My **achievements** and rankings\n• My **education** background\n• My **journey** from engineer to entrepreneur\n• How to **contact** me\n\nWhat would you like to explore?`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 800);
  };

  const suggestedQuestions = [
    "Tell me about your projects",
    "What's your experience?",
    "What are your skills?",
    "How can I contact you?",
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 space-y-6">
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                </div>
              )}

              <motion.div
                className={`max-w-[80%] sm:max-w-2xl ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "glass border border-border/50"
                } rounded-2xl px-6 py-4`}
                whileHover={{ scale: 1.01 }}
              >
                <div className="text-sm sm:text-base whitespace-pre-wrap leading-relaxed">
                  {message.content.split('\n').map((line, i) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <strong key={i} className="block mb-2 text-lg">{line.replace(/\*\*/g, '')}</strong>;
                    }
                    if (line.startsWith('**')) {
                      const parts = line.split('**');
                      return <p key={i} className="mb-1"><strong>{parts[1]}</strong>{parts[2]}</p>;
                    }
                    return <p key={i} className="mb-1">{line}</p>;
                  })}
                </div>
              </motion.div>

              {message.role === "user" && (
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-5 w-5" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div className="glass border border-border/50 rounded-2xl px-6 py-4">
              <div className="flex gap-2">
                <motion.div
                  className="w-2 h-2 bg-primary rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                />
                <motion.div
                  className="w-2 h-2 bg-primary rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 bg-primary rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions (only show at start) */}
      {messages.length <= 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 sm:px-6 pb-4"
        >
          <p className="text-sm text-muted-foreground mb-3">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question) => (
              <Button
                key={question}
                variant="outline"
                size="sm"
                onClick={() => {
                  setInput(question);
                  setTimeout(() => handleSend(), 100);
                }}
                className="glass border-border/50 hover:border-primary/50"
                data-testid={`suggested-${question.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Sparkles className="h-3 w-3 mr-2" />
                {question}
              </Button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <div className="border-t border-border/50 p-4 sm:p-6 glass">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything about Srikar's background..."
              className="glass border-border/50 text-base"
              data-testid="input-chat"
            />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleSend}
                disabled={!input.trim()}
                className="relative overflow-hidden group"
                data-testid="button-send-chat"
              >
                <Send className="h-5 w-5" />
                <motion.div
                  className="absolute inset-0 bg-primary/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
