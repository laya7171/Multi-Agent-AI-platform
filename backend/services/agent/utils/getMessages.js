import axios from "axios";

export const getMessages = async (conversationId) => {
  // Implementation for fetching messages
  try {
    const { data } = await axios.get(
      `${process.env.CHAT_SERVICE}/get-message/${conversationId}`,
    );
    return data;
  } catch (err) {
    return null;
    console.log("Error fetching messages:", err.message);
  }
};
