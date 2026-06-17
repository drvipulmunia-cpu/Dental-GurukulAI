import { useState, useEffect, useCallback } from "react";
import type { AiAskResponse } from "@workspace/api-client-react";

export type UserMessage = {
  role: "user";
  content: string;
};

export type AiMessage = {
  role: "ai";
  content: string;
  structured?: AiAskResponse;
};

export type ChatMessage = UserMessage | AiMessage;

const STORAGE_KEY = "dg_ai_chat";
const TOPIC_KEY = "dg_ai_chat_topic";

const WELCOME_MESSAGE: ChatMessage = {
  role: "ai",
  content:
    "Hello! I am your **DentalGurukul AI Mentor**.\n\nWhat topic would you like to explore today? I can help with any dental subject — just ask a question or pick a mode below.",
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
  }
  return fallback;
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}

export function useAiChatHistory() {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadFromStorage<ChatMessage[]>(STORAGE_KEY, [WELCOME_MESSAGE])
  );
  const [currentTopic, setCurrentTopicState] = useState<string>(() =>
    loadFromStorage<string>(TOPIC_KEY, "")
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEY, messages);
  }, [messages]);

  const setCurrentTopic = useCallback((topic: string) => {
    setCurrentTopicState(topic);
    saveToStorage(TOPIC_KEY, topic);
  }, []);

  const addMessage = useCallback((msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
  }, []);

  const clearHistory = useCallback(() => {
    const fresh = [WELCOME_MESSAGE];
    setMessages(fresh);
    setCurrentTopicState("");
    saveToStorage(STORAGE_KEY, fresh);
    saveToStorage(TOPIC_KEY, "");
  }, []);

  return {
    messages,
    setMessages,
    currentTopic,
    setCurrentTopic,
    addMessage,
    clearHistory,
  };
}
