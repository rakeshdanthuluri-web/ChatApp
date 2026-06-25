import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import type { ChatMessage, Conversation } from "./types";
import { createId, generateTitle, loadConversations, saveConversations } from "./storage";
import { MOCK_REPLY_DELAY_MS, getMockReply } from "./mockAssistant";
import "./App.css";

export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isNewChatPending, setIsNewChatPending] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadConversations();
    setConversations(loaded);
    if (loaded.length > 0) {
      const mostRecent = [...loaded].sort((a, b) => b.createdAt - a.createdAt)[0];
      setActiveId(mostRecent.id);
      setIsNewChatPending(false);
    } else {
      setActiveId(createId());
      setIsNewChatPending(true);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveConversations(conversations);
  }, [conversations, hydrated]);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId]
  );
  const loadError = !isNewChatPending && activeConversation === null;

  function handleNewChat() {
    setActiveId(createId());
    setIsNewChatPending(true);
  }

  function handleSelect(id: string) {
    setActiveId(id);
    setIsNewChatPending(false);
  }

  function handleSendMessage(text: string) {
    const userMessage: ChatMessage = { id: createId(), role: "user", content: text, createdAt: Date.now() };
    const conversationId = activeId;

    setConversations((prev) => {
      const existingIndex = prev.findIndex((c) => c.id === conversationId);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          messages: [...updated[existingIndex].messages, userMessage],
        };
        return updated;
      }
      const newConversation: Conversation = {
        id: conversationId,
        title: generateTitle(text),
        messages: [userMessage],
        createdAt: Date.now(),
      };
      return [...prev, newConversation];
    });
    setIsNewChatPending(false);

    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: "assistant",
        content: getMockReply(),
        createdAt: Date.now(),
      };
      setConversations((prev) =>
        prev.map((c) => (c.id === conversationId ? { ...c, messages: [...c.messages, assistantMessage] } : c))
      );
    }, MOCK_REPLY_DELAY_MS);
  }

  return (
    <div className="app-layout">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={handleSelect}
        onNewChat={handleNewChat}
      />
      <ChatWindow conversation={activeConversation} loadError={loadError} onSendMessage={handleSendMessage} />
    </div>
  );
}
