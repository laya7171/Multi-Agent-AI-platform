import { useSelector } from "react-redux";
import { MessageSquare } from "lucide-react";

function Nav() {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { messages } = useSelector((state) => state.message);
  const messageCount = messages?.length ?? 0;

  return (
    <header className="flex h-16 w-full shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#0d0f14] px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/15 bg-indigo-400/10">
          <MessageSquare size={17} className="text-indigo-300" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold tracking-tight text-slate-100">
            {selectedConversation?.title || "New Chat"}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">Your conversation</p>
        </div>
      </div>

      <div className="ml-3 shrink-0 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-400">
        {messageCount} {messageCount === 1 ? "message" : "messages"}
      </div>
    </header>
  );
}

export default Nav;
