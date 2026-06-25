const REPLIES = [
  "That's an interesting point. Tell me more about what you're trying to achieve.",
  "Here's a quick thought on that — could you share a bit more context?",
  "Got it. Based on what you've shared, here's how I'd approach it.",
  "I see what you mean. Let's break that down step by step.",
  "Thanks for the detail. Here's a possible direction to consider.",
];

export function getMockReply(): string {
  return REPLIES[Math.floor(Math.random() * REPLIES.length)];
}

export const MOCK_REPLY_DELAY_MS = 600;
