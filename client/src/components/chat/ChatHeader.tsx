import { Phone, Video, MoreVertical } from "lucide-react";
import ConnectionStatus from "./ConnectionStatus";

import { useChatStore } from "../../store/chatStore";

const ChatHeader = () => {
  const { selectedChat } = useChatStore();

  return (
    <div className="
      h-[85px]
      border-b
      border-[#1f2c34]
      bg-[#111b21]
      px-6
      flex
      items-center
      justify-between
    ">

      <div className="flex items-center gap-4">

        <div className="
          h-12
          w-12
          rounded-full
          bg-green-500
          flex
          items-center
          justify-center
          font-bold
          text-white
        ">
          {selectedChat?.name?.charAt(0) || "C"}
        </div>

        <div>
          <h2 className="text-white font-semibold text-lg">
            {selectedChat?.name || "Select a chat"}
          </h2>

          <ConnectionStatus />
        </div>

      </div>

      <div className="flex items-center gap-3">

        <button className="
          h-11
          w-11
          rounded-xl
          bg-[#202c33]
          hover:bg-[#2a3942]
          transition
          flex
          items-center
          justify-center
        ">
          <Phone className="text-white" size={18} />
        </button>

        <button className="
          h-11
          w-11
          rounded-xl
          bg-[#202c33]
          hover:bg-[#2a3942]
          transition
          flex
          items-center
          justify-center
        ">
          <Video className="text-white" size={18} />
        </button>

        <button className="
          h-11
          w-11
          rounded-xl
          bg-[#202c33]
          hover:bg-[#2a3942]
          transition
          flex
          items-center
          justify-center
        ">
          <MoreVertical className="text-white" size={18} />
        </button>

      </div>
    </div>
  );
};

export default ChatHeader;