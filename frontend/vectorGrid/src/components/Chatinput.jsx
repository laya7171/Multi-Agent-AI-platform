import { Mic, Paperclip, Send } from "lucide-react";
import { useState } from "react";
import sendMessage from "../features/sendMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessages } from "../redux/messageSlice";

function Chatinput() {
  const [value, setValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { selectedConversation } = useSelector((state) => state.conversation);

  const handleSendMessage = async () => {
    const prompt = value.trim();
    const conversationId = selectedConversation?._id;
    if (!prompt || !conversationId || isSending) return;

    setIsSending(true);
    setError("");
    try {
      const result = await sendMessage({ prompt, conversationId });
      if (!Array.isArray(result?.messages) || result.messages.length === 0) {
        throw new Error("The agent returned no messages.");
      }
      dispatch(addMessages(result.messages));
      setValue("");
    } catch (sendError) {
      console.error("Failed to send message:", sendError);
      setError(
        sendError.response?.data?.message ||
          "Could not send your message. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full shrink-0 border-t border-white/[0.06] bg-[#0d0f14] px-3 py-4 md:px-5">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-white/[0.08] bg-[#17191f] px-4 py-3.5 shadow-lg shadow-black/10 transition-colors focus-within:border-indigo-400/40">
        <textarea
          aria-label="Message"
          rows={2}
          placeholder="Ask anything..."
          onChange={(e) => setValue(e.target.value)}
          value={value}
          className="max-h-40 min-h-12 w-full resize-none overflow-y-auto bg-transparent text-sm leading-6 text-slate-200 outline-none placeholder:text-slate-500 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        />
        {error && (
          <p role="alert" className="text-xs text-red-400">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Attach file"
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600
            hover:text-slate-400 hover:bg-white/[0.06] transition-colors border border-transparent hover:border-white/[0.06]
            transition-all duration-150 bg-transparent cursor-pointer"
            >
              <Paperclip size={16} />
            </button>
            <button
              type="button"
              aria-label="Attach file"
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600
            hover:text-slate-400 hover:bg-white/[0.06] transition-colors border border-transparent hover:border-white/[0.06]
            transition-all duration-150 bg-transparent cursor-pointer"
            >
              <Mic size={16} />
            </button>
          </div>
          <button
            type="button"
            disabled={!value.trim() || !selectedConversation?._id || isSending}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-non cursor-pointer transition-all duration-150
          ${
            value.trim() && selectedConversation?._id && !isSending
              ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white"
              : "bg-white/[0.05] text-slate-500"
          }`}
            onClick={handleSendMessage}
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatinput;
