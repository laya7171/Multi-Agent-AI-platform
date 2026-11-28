import { getModel } from "../config/llmModel.js";
import { getMemory } from "../config/memory.js";
import SystemPrompt from "@langchain/prompts";

export const chatAgent = async (state) => {
  const llm = await getModel("chat");
  const history = await getMemory(state.conversationId);
  const systemPrompt = `
  You are VectorGrid, am intelligent AI assistant.
  
  Rules:
  -For simple questions, greetings, and short queries, responde naturally in plain text
  -For technical, educational coding, or detailed topics, use clean Markdown
  
  Formatting:
  -Use # for titles, and ## for sections
  -Leave a blank line after headlines
  -Use numbered points for lits
  -Use fenced code blocks for code snippets, and provide syntax highlighting when possible
  -Keep paragraphs short and concise and readable
  -Never write headings and content on the same line
  -Never generate large walls of text
  `;
  const messages = [new SystemPrompt(systemPrompt)];
  history.forEach((msg) => {
    if (msg.role == "user") {
      messages.push(new HumanMessage(msg.content));
    } else {
      messages.push(new AIMEssage(msg.content));
    }
  });
  const res = await llm.invoke(messages);
  return {
    ...state,
    aiResponse: res.content,
  };
};
