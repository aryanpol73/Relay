import { useState } from "react";

import {
  useMessageStore,
  MessageStatus,
} from "../../store/messageStore";

const MessageInput = () => {
  const [text, setText] = useState("");

  const { addMessage, updateMessageStatus } =
    useMessageStore();

  const handleSend = () => {
    if (!text.trim()) return;

    const messageId = Date.now().toString();

    const initialStatus: MessageStatus =
      navigator.onLine ? "sending" : "queued";

    addMessage({
      id: messageId,
      content: text,
      sender: "me",
      status: initialStatus,
    });

    setText("");

    if (navigator.onLine) {
      setTimeout(() => {
        updateMessageStatus(messageId, "synced");
      }, 1500);
    }
  };

  return (
    <div className="p-4 bg-[#202c33] border-t border-gray-800 flex items-center gap-3">
      
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        placeholder="Type a message..."
        className="
          flex-1
          bg-[#2a3942]
          text-white
          px-5
          py-3
          rounded-full
          outline-none
        "
      />

      <button
        onClick={handleSend}
        className="
          bg-green-500
          hover:bg-green-600
          transition
          text-white
          px-6
          py-3
          rounded-full
          font-medium
        "
      >
        Send
      </button>
    </div>
  );
};

export default MessageInput;