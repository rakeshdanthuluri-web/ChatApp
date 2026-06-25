import type { Conversation } from "./types";

const STORAGE_KEY = "chatgpt-app:conversations";
const TITLE_MAX_LENGTH = 40;

export function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveConversations(conversations: Conversation[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
}

export function generateTitle(firstMessage: string): string {
  const collapsed = firstMessage.trim().replace(/\s+/g, " ");
  if (collapsed.length <= TITLE_MAX_LENGTH) return collapsed || "New chat";
  return `${collapsed.slice(0, TITLE_MAX_LENGTH).trimEnd()}…`;
}

export function createId(): string {
  return crypto.randomUUID();
}
