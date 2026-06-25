import type { ChatMessage } from "../types";

export default function MessageBubble({ message }: { message: ChatMessage }) {
  return (
    <div className={`message message--${message.role}`}>
      <div className="message-role">{message.role === "user" ? "You" : "Assistant"}</div>
      <div className="message-content">{message.content}</div>
    </div>
  );
}
