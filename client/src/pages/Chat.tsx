import Sidebar from "../components/sidebar/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";

const Chat = () => {
  return (
    <div className="h-screen bg-[#0a1014] p-4">
      
      <div className="
        h-full
        flex
        overflow-hidden
        rounded-3xl
        border
        border-[#1f2c34]
        bg-[#111b21]
        shadow-2xl
      ">
        <Sidebar />
        <ChatWindow />
      </div>

    </div>
  );
};

export default Chat;