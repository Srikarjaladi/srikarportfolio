import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function parseMarkdown(text: string) {
  const parts: (string | JSX.Element)[] = [];
  let currentIndex = 0;
  let key = 0;

  while (currentIndex < text.length) {
    // Check for links first: [text](url)
    const linkStart = text.indexOf('[', currentIndex);
    const boldStart = text.indexOf('**', currentIndex);
    
    // Determine which comes first
    const nextSpecial = linkStart === -1 ? boldStart : 
                        boldStart === -1 ? linkStart :
                        Math.min(linkStart, boldStart);
    
    if (nextSpecial === -1) {
      parts.push(text.slice(currentIndex));
      break;
    }
    
    // Add text before special marker
    if (nextSpecial > currentIndex) {
      parts.push(text.slice(currentIndex, nextSpecial));
    }
    
    // Handle link
    if (nextSpecial === linkStart) {
      const linkTextEnd = text.indexOf(']', linkStart);
      if (linkTextEnd !== -1 && text[linkTextEnd + 1] === '(') {
        const linkUrlEnd = text.indexOf(')', linkTextEnd + 1);
        if (linkUrlEnd !== -1) {
          const linkText = text.slice(linkStart + 1, linkTextEnd);
          const linkUrl = text.slice(linkTextEnd + 2, linkUrlEnd);
          parts.push(
            <a 
              key={key++} 
              href={linkUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary hover:underline font-medium"
            >
              {linkText}
            </a>
          );
          currentIndex = linkUrlEnd + 1;
          continue;
        }
      }
      parts.push(text[linkStart]);
      currentIndex = linkStart + 1;
      continue;
    }
    
    // Handle bold
    if (nextSpecial === boldStart) {
      const boldEnd = text.indexOf('**', boldStart + 2);
      
      if (boldEnd === -1) {
        parts.push(text.slice(boldStart));
        break;
      }
      
      const boldText = text.slice(boldStart + 2, boldEnd);
      parts.push(<strong key={key++} className="font-semibold">{boldText}</strong>);
      currentIndex = boldEnd + 2;
    }
  }
  
  return parts;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "👋 Hi! I'm Srikar's AI assistant. I can help you learn about:\n\n• His projects (StorySphere, Finquora, OptionEdge, AI Resume Generator, etc.)\n• His company story (Treviant LLC)\n• His experience and work history\n• His skills and technical expertise\n• His achievements and rankings\n• His education background\n• His journey from engineer to entrepreneur\n• How to contact him\n\nWhat would you like to explore?",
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

  const { toast } = useToast();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    const messageContent = input;
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: messageContent }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(data.timestamp),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I'm having trouble responding right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestedQuestions = [
    "Tell me about Treviant LLC",
    "What's your company story?",
    "What are your projects?",
    "What's Srikar's GPA?",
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
                <div className="text-sm sm:text-base leading-relaxed">
                  {message.content.split('\n').map((line, i) => (
                    <div key={i} className={i > 0 ? 'mt-2' : ''}>
                      {parseMarkdown(line)}
                    </div>
                  ))}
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
