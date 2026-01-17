"use client";

import { zomiAiChat } from "@/ai/flows/zomi-ai-chat";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { LoaderCircle, Send, User } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const Logo = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
      <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Dam maw! Kei Zomi AI hi'ng! Tuni bang kong huh thei ding hiam?, Ka laimal lem loh na a om leh hong thei siam in maw!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    const messageToSend = input;
    setInput("");

    startTransition(async () => {
      try {
        const { response } = await zomiAiChat({ message: messageToSend });
        const assistantMessage: Message = { role: "assistant", content: response };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (e: any) {
        console.error(e);
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: e.message || "Could not get a response from Zomi AI.",
        });
        setMessages((prev) => prev.slice(0, prev.length -1));
      }
    });
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
      <ScrollArea className="flex-1 p-4 sm:p-6">
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-4",
                message.role === "user" && "justify-end"
              )}
            >
              {message.role === "assistant" && (
                <Avatar className="h-8 w-8 border border-accent/50">
                  <AvatarFallback className="bg-secondary">
                    <Logo />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-[75%] rounded-lg p-3 text-sm whitespace-pre-wrap",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                )}
              >
                {message.content}
              </div>
              {message.role === "user" && (
                 <Avatar className="h-8 w-8 border border-primary/50">
                 <AvatarFallback className="bg-background">
                   <User className="h-4 w-4 text-primary" />
                 </AvatarFallback>
               </Avatar>
              )}
            </div>
          ))}
          {isPending && (
            <div className="flex items-start gap-4">
               <Avatar className="h-8 w-8 border border-accent/50">
                  <AvatarFallback className="bg-secondary">
                    <Logo />
                  </AvatarFallback>
                </Avatar>
              <div className="flex items-center space-x-2 rounded-lg p-3 bg-secondary">
                <LoaderCircle className="h-4 w-4 animate-spin text-accent" />
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
        </div>
        <div ref={messagesEndRef} />
      </ScrollArea>
      <div className="p-4 border-t border-accent/20 bg-background/50 backdrop-blur-sm">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-4"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything in Zomi..."
            className="flex-1 bg-input/50 border-border focus-visible:ring-ring"
            disabled={isPending}
          />
          <Button type="submit" size="icon" disabled={!input.trim() || isPending}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
