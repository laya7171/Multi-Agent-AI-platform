import React from "react";
import { useEffect } from "react";
import Nav from "./Nav";
import MessageList from "./MessageList";
import Chatinput from "./Chatinput";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import getMessages from "../features/getMessages";
import { setMessages } from "../redux/messageSlice";

function ChatArea() {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const dispatch = useDispatch();
  useEffect(() => {
    const getMesg = async () => {
      if (!selectedConversation) return;
      const data = await getMessages(selectedConversation._id);
      dispatch(setMessages(data));
    };
    getMesg();
  }, [selectedConversation]);
  return (
    <main className="min-w-0 flex-1 h-screen flex flex-col items-stretch justify-start bg-[#111318] text-slate-300">
      <Nav />
      <MessageList />
      <Chatinput />
    </main>
  );
}

export default ChatArea;
