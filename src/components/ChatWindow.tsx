import { useState } from "react";
import type { Conversation } from "../types";
import { checkForPII } from "../piiGuardrail";
import MessageBubble from "./MessageBubble";

interface ChatWindowProps {
  conversation: Conversation | null;
  loadError: boolean;
  onSendMessage: (text: string) => void;
}

export default function ChatWindow({ conversation, loadError, onSendMessage }: ChatWindowProps) {
  const [draft, setDraft] = useState("");
  const [blockedReason, setBlockedReason] = useState<string | null>(null);

  function handleDraftChange(value: string) {
    setDraft(value);
    if (blockedReason) setBlockedReason(null);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const piiCheck = checkForPII(text);
    if (piiCheck.blocked) {
      setBlockedReason(
        `This message was blocked because it appears to contain sensitive information (${piiCheck.matchedTerms.join(
          ", "
        )}). Please remove it and try again.`
      );
      return;
    }

    onSendMessage(text);
    setDraft("");
  }

  if (loadError) {
    return (
      <main className="chat-window">
        <div className="error-state">Sorry, this chat couldn't be loaded. Please try another one.</div>
      </main>
    );
  }

  return (
    <main className="chat-window">
      <div className="message-list">
        {!conversation || conversation.messages.length === 0 ? (
          <div className="welcome-state">Start a new conversation below.</div>
        ) : (
          conversation.messages.map((message) => <MessageBubble key={message.id} message={message} />)
        )}
      </div>
      {blockedReason && (
        <div className="pii-warning" role="alert">
          {blockedReason}
        </div>
      )}
      <form className="composer" onSubmit={handleSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(event) => handleDraftChange(event.target.value)}
          placeholder="Message ChatGPT Application..."
          aria-label="Message input"
        />
        <button type="submit" disabled={!draft.trim()}>
          Send
        </button>
      </form>
    </main>
  );
}
