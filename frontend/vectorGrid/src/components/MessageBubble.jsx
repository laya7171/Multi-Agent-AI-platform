function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div
      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3.5 text-sm leading-7 shadow-md transition-colors sm:max-w-[75%] ${
        isUser
          ? "rounded-tr-md bg-gradient-to-br from-indigo-500 to-violet-700 text-white shadow-indigo-950/25"
          : "rounded-tl-md border border-white/[0.07] bg-white/[0.04] text-slate-200 shadow-black/10"
      }`}
    >
      {content}
    </div>
  );
}

export default MessageBubble;
