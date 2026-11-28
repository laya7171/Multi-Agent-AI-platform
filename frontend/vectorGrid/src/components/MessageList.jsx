import { useSelector } from "react-redux";
import MessageBubble from "./MessageBubble";

const suggestions = [
  "Write a Netflix clone",
  "Explain Redis",
  "Build a dashboard",
];

function MessageList() {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { messages } = useSelector((state) => state.message);
  const isEmpty = messages.length === 0 || !selectedConversation;

  return (
    <section className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-1 flex-col px-4 sm:px-6">
        {isEmpty ? (
          <div className="flex w-full flex-1 flex-col items-center justify-center px-4 py-12 text-center">
            <div className="w-full space-y-3">
              <h1 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                VectorGrid
              </h1>
              <h2 className="text-lg font-medium text-slate-300 sm:text-xl">
                How can I help you?
              </h2>
              <p className="mx-auto max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
                Ask me anything — code, ideas, explanations, or just a quick
                question.
              </p>
            </div>
            <div className="mt-7 flex w-full max-w-xl flex-wrap justify-center gap-2.5">
              {suggestions.map((suggestion) => (
                <span
                  key={suggestion}
                  className="rounded-xl border border-white/[0.08] bg-[#17191f] px-4 py-3 text-xs text-slate-400 shadow-sm transition-colors hover:border-indigo-400/30 hover:bg-[#1d2028] hover:text-slate-200 sm:text-sm"
                >
                  {suggestion}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6 py-8">
            {messages.map((message) => (
              <div
                key={message._id}
                className={`flex w-full ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <MessageBubble
                  role={message.role}
                  content={message.content}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MessageList;
