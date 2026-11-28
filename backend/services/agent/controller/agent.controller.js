import axios from "axios";
import graph from "../graph/graph.js";
import { addMessage } from "../config/memory.js";

export const agent = async (req, res) => {
  try {
    const { prompt, conversationId } = req.body || {};
    if (typeof prompt !== "string" || !prompt.trim() || !conversationId) {
      return res
        .status(400)
        .json({ message: "prompt and conversationId are required" });
    }

    await addMessage(conversationId, "user", prompt.trim());

    const { data: userMessage } = await axios.post(
      `${process.env.CHAT_SERVICE_URL}/save-message`,
      {
        conversationId,
        role: "user",
        content: prompt.trim(),
      },
    );
    const result = await graph.invoke({
      prompt: prompt.trim(),
      conversationId,
    });
    const response = result.aiResponse;
    const { data: assistantMessage } = await axios.post(
      `${process.env.CHAT_SERVICE_URL}/save-message`,
      {
        conversationId,
        role: "assistant",
        content: response,
      },
    );

    return res.status(200).json({
      message: response,
      messages: [userMessage, assistantMessage],
    });
  } catch (err) {
    console.error("Agent request failed:", err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
