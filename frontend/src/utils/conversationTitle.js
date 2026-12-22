const TITLE_LIMIT = 60;

export function conversationTitleFromMessage(message) {
  const normalized = message.replace(/\s+/g, " ").trim();
  if (normalized.length <= TITLE_LIMIT) return normalized;
  return `${normalized.slice(0, TITLE_LIMIT - 1).trimEnd()}…`;
}
