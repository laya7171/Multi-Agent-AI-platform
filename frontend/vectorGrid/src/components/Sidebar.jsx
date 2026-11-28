import React, { useEffect, useState } from "react";
import {
  Coins,
  LogOut,
  MessageSquare,
  PanelLeftIcon,
  PenSquare,
  Plus,
  User,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../../utils/firebase";
import { createConversation } from "../features/createConversation";
import { getConversations } from "../features/getConversations";
import { setUserData } from "../redux/userSlice";
import logOut from "../features/logOut";
import {
  addConversation,
  setConversations,
  setSelectedConversation,
} from "../redux/conversationSlice";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [creatingConversation, setCreatingConversation] = useState(false);
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);
  const { conversations, selectedConversation } = useSelector(
    (state) => state.conversation,
  );
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    if (!userData || selectedConversation) return;

    const loadConversations = async () => {
      setLoadingConversations(true);
      const data = await getConversations();
      const loadedConversations = Array.isArray(data) ? data : [];
      dispatch(setConversations(loadedConversations));
      if (loadedConversations.length > 0) {
        dispatch(setSelectedConversation(loadedConversations[0]));
      }
      setLoadingConversations(false);
    };

    loadConversations();
  }, [dispatch, selectedConversation, userData]);

  const handleCreateConversation = async () => {
    setCreatingConversation(true);
    try {
      const conversation = await createConversation();
      if (!conversation?._id) return;

      dispatch(addConversation(conversation));
      dispatch(setSelectedConversation(conversation));
    } finally {
      setCreatingConversation(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
      await signOut(auth);
      dispatch(setUserData(null));
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside
      className={`hidden lg:flex h-screen shrink-0 flex-col overflow-hidden bg-[#0d0f14] border-r border-white/[0.06] transition-[width] duration-200 ${
        collapsed ? "w-[72px]" : "w-[270px]"
      }`}
    >
      <div className="h-16 px-3 flex items-center justify-between border-b border-white/[0.06]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.06]"
          >
            <PanelLeftIcon size={18} />
          </button>
          {!collapsed && (
            <>
              <span className="font-semibold text-slate-100">VectorGrid</span>
              <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-400/20 px-2 py-0.5 rounded-full">
                FREE
              </span>
            </>
          )}
        </div>

        {!collapsed && (
          <button
            type="button"
            aria-label="Create chat"
            onClick={handleCreateConversation}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.06]"
          >
            <PenSquare size={17} />
          </button>
        )}
      </div>

      <div className="px-3 py-3">
        <button
          type="button"
          onClick={handleCreateConversation}
          disabled={creatingConversation}
          className={`h-10 flex items-center justify-center gap-2 rounded-lg bg-indigo-500 text-sm font-medium text-white hover:bg-indigo-400 transition-colors ${
            collapsed ? "w-10 mx-auto" : "w-full"
          }`}
        >
          <Plus size={17} />
          {!collapsed && (
            <span>{creatingConversation ? "Creating..." : "New Chat"}</span>
          )}
        </button>
      </div>

      {collapsed ? (
        <div className="flex-1 min-h-0 px-2 pb-3 flex flex-col items-center gap-1 overflow-y-auto">
          {conversations.slice(0, 8).map((conversation) => {
            const isActive =
              selectedConversation?._id === conversation._id;

            return (
              <button
                type="button"
                key={conversation._id}
                title={conversation.title || "New Chat"}
                aria-label={conversation.title || "Open conversation"}
                onClick={() =>
                  dispatch(setSelectedConversation(conversation))
                }
                className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "text-slate-500 hover:bg-white/[0.06] hover:text-slate-200"
                }`}
              >
                <MessageSquare size={16} />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 min-h-0 px-2 pb-3">
          <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Recent
          </p>
          <div className="h-full overflow-y-auto">
            {loadingConversations ? (
              <p className="px-2 py-3 text-sm text-slate-500">
                Loading conversations...
              </p>
            ) : conversations.length === 0 ? (
              <p className="px-2 py-3 text-sm text-slate-500">
                No recent conversations
              </p>
            ) : (
              conversations.map((conversation) => {
                const isActive = selectedConversation?._id === conversation._id;

                return (
                  <button
                    type="button"
                    key={conversation._id}
                    onClick={() =>
                      dispatch(setSelectedConversation(conversation))
                    }
                    className={`w-full mb-1 px-3 py-2.5 flex items-center gap-2.5 text-left rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-white/[0.08] text-slate-100"
                        : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                    }`}
                  >
                    <MessageSquare size={15} className="shrink-0" />
                    <span className="truncate">
                      {conversation.title || "New Chat"}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      <div className="border-t border-white/[0.06] p-3">
        {collapsed ? (
          <button
            type="button"
            title="Account"
            onClick={handleLogout}
            className="w-10 h-10 mx-auto flex items-center justify-center overflow-hidden rounded-full bg-slate-800 ring-1 ring-white/[0.08]"
          >
            {userData?.avatar && !imageError ? (
              <img
                src={userData.avatar}
                alt={userData.name || "User"}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <User size={18} className="text-slate-400" />
            )}
          </button>
        ) : userData ? (
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-2.5">
              <div className="w-9 h-9 shrink-0 overflow-hidden rounded-full bg-slate-800 ring-1 ring-white/[0.08] flex items-center justify-center">
                {userData.avatar && !imageError ? (
                  <img
                    src={userData.avatar}
                    alt={userData.name || "User"}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={18} className="text-slate-400" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-200">
                  {userData.name || "User"}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Free plan</p>
              </div>

              <button
                type="button"
                title="Credits"
                className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-amber-400 hover:bg-amber-400/10 transition-colors"
              >
                <Coins size={16} />
              </button>
              <button
                type="button"
                title="Log out"
                onClick={handleLogout}
                className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="h-[58px] rounded-xl border border-white/[0.05] bg-white/[0.025]" />
          )}
      </div>
    </aside>
  );
}

export default Sidebar;
