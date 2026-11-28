import redis from "../../../shared/redis.js";

export const getMemory = async (conversationId) => {
  const key = `conversation:${conversationId}`;
  const cached = await redis.get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  const messages = await getMessages(conversationId);
  await redis.set(key, JSON.stringify(messages), "EX", 3600 * 24); // Cache for 24 hours
  return messages;
};

export const addMessage = async (conversationId, role, content) => {
  const key = `conversation:${conversationId}`;
  const rawMessages = await redis.get(key);
  const messages = JSON.parse(rawMessages) || [];
  messages.push({ role, content });
  if (messages.length > 20) {
    messages.shift(); // Remove the oldest message if there are more than 20
  }
  await redis.set(key, JSON.stringify(messages), "EX", 3600 * 24); // Cache for 24 hours
};
