import { useEffect } from "react";

import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

import {
  useMessageStore,
} from "../../store/messageStore";

const ChatWindow = () => {
  const {
    messages,
    updateMessageStatus,
  } = useMessageStore();

  useEffect(() => {
    const handleOnline = () => {
      messages.forEach((message) => {
        if (message.status === "queued") {
          
          updateMessageStatus(
            message.id,
            "sending"
          );

          setTimeout(() => {
            updateMessageStatus(
              message.id,
              "synced"
            );
          }, 1500);
        }
      });
    };

    window.addEventListener(
      "online",
      handleOnline
    );

    return () => {
      window.removeEventListener(
        "online",
        handleOnline
      );
    };
  }, [messages, updateMessageStatus]);

  return (
    <div className="flex flex-col flex-1 bg-[#0b141a]">
      
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message.content}
            status={message.status}
            own={message.sender === "me"}
          />
        ))}

      </div>

      <MessageInput />
    </div>
  );
};

export default ChatWindow;