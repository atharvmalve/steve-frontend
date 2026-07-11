"use client";

import * as React from "react";
import { Send, Command, Loader2 } from "lucide-react";
import { ChatbotPreviewResponse } from "@/types/onboarding";
import { onboardingApi } from "@/lib/api-onboarding";
import { Input } from "@/components/ui/input";

interface ChatPreviewProps {
  previewData: ChatbotPreviewResponse;
  widgetPosition: "right" | "left" | "inline";
}

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
}

export function ChatPreview({ previewData, widgetPosition }: ChatPreviewProps) {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [inputValue, setInputValue] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMessages([
      {
        id: "initial",
        sender: "bot",
        text: previewData.greeting || `Hello! I'm Stevve, the AI assistant for ${previewData.name || "your company"}. Ask me anything.`,
      },
    ]);
  }, [previewData]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsgId = Math.random().toString();
    setMessages((prev) => [...prev, { id: userMsgId, sender: "user", text }]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await onboardingApi.sendPreviewMessage({
        chatbot_id: previewData.id,
        message: text,
      });
      setMessages((prev) => [
        ...prev,
        { id: Math.random().toString(), sender: "bot", text: response.answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: "I experienced an architecture verification discrepancy parsing that execution frame. Please retry.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const activeColor = previewData.brand_color || "#2563EB";

  return (
    <div className="w-full bg-white dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 shadow-2xl rounded-2xl overflow-hidden flex flex-col h-[480px] transition-all duration-300">
      <div 
        className="px-4 py-3.5 flex items-center justify-between border-b border-neutral-100 dark:border-zinc-900 text-white"
        style={{ backgroundColor: activeColor }}
      >
        <div className="flex items-center space-x-2.5">
          {previewData.logo_url ? (
            <img src={previewData.logo_url} alt="Logo" className="h-6 w-6 rounded-md object-cover bg-white p-0.5" />
          ) : (
            <div className="h-6 w-6 rounded-md bg-white/20 flex items-center justify-center">
              <Command className="h-3.5 w-3.5 text-white stroke-[2.5]" />
            </div>
          )}
          <span className="font-semibold text-sm tracking-tight">{previewData.name || "Stevve Core"}</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider font-bold opacity-80">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50/50 dark:bg-zinc-950/40">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-1 duration-200`}
          >
            <div
              className={`max-w-[85%] px-3.5 py-2 rounded-xl text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 shadow-sm"
                  : "bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-neutral-200/60 dark:border-zinc-800/60 shadow-xs"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-zinc-900 px-4 py-2.5 rounded-xl border border-neutral-200/60 dark:border-zinc-800/60 flex items-center space-x-1">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-neutral-400 stroke-[2.5]" />
              <span className="text-xs text-neutral-400 font-medium">Streaming resolution...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {previewData.suggested_questions && previewData.suggested_questions.length > 0 && messages.length === 1 && (
        <div className="px-4 py-2 bg-neutral-50/30 dark:bg-zinc-950/20 flex flex-wrap gap-1.5 border-t border-neutral-100 dark:border-zinc-900/60">
          {previewData.suggested_questions.slice(0, 3).map((question, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isTyping}
              onClick={() => handleSendMessage(question)}
              className="text-xs bg-white dark:bg-zinc-900 hover:border-neutral-300 dark:hover:border-zinc-700 text-neutral-600 dark:text-neutral-400 font-medium px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-zinc-800 transition-all text-left whitespace-nowrap overflow-hidden text-ellipsis max-w-full disabled:opacity-50"
            >
              {question}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="p-3 bg-white dark:bg-zinc-950 border-t border-neutral-100 dark:border-zinc-900 flex items-center gap-2"
      >
        <Input
          type="text"
          placeholder="Ask a question about our business..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isTyping}
          className="flex-1 h-9 bg-neutral-50 dark:bg-zinc-900 text-sm border-0 focus-visible:ring-1 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-300 rounded-lg"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isTyping}
          className="h-9 w-9 bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 rounded-lg flex items-center justify-center hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        >
          <Send className="h-3.5 w-3.5 stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
}