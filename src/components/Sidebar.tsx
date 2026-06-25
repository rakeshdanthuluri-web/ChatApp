import type { Conversation } from "../types";

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
}

export default function Sidebar({ conversations, activeId, onSelect, onNewChat }: SidebarProps) {
  return (
    <aside className="sidebar">
      <button className="new-chat-button" onClick={onNewChat}>
        + New chat
      </button>
      <div className="chat-list">
        {conversations.length === 0 ? (
          <p className="empty-state">No chat history yet</p>
        ) : (
          conversations
            .slice()
            .sort((a, b) => b.createdAt - a.createdAt)
            .map((conversation) => (
              <button
                key={conversation.id}
                className={
                  conversation.id === activeId ? "chat-list-item chat-list-item--active" : "chat-list-item"
                }
                onClick={() => onSelect(conversation.id)}
                title={conversation.title}
              >
                {conversation.title}
              </button>
            ))
        )}
      </div>
    </aside>
  );
}
