import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";

import { useChatStore } from "../../store/chatStore";

const Sidebar = () => {
  const { setSelectedChat } = useChatStore();

  return (
    <div className="
      w-[340px]
      bg-[#111b21]
      border-r
      border-[#1f2c34]
      flex
      flex-col
    ">

      {/* Header */}
      <div className="
        p-5
        border-b
        border-[#1f2c34]
        flex
        items-center
        justify-between
      ">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Relay
          </h1>

          <p className="text-sm text-gray-400">
            Team Communication
          </p>
        </div>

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
          <Plus className="text-white" size={20} />
        </button>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="
          bg-[#202c33]
          rounded-xl
          px-4
          py-3
          flex
          items-center
          gap-3
        ">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search conversations"
            className="
              bg-transparent
              outline-none
              text-sm
              text-white
              flex-1
            "
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2">

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() =>
            setSelectedChat({
              id: "1",
              name: "John Doe",
            })
          }
          className="
            p-4
            rounded-2xl
            bg-[#202c33]
            hover:bg-[#2a3942]
            cursor-pointer
            transition
          "
        >
          <div className="flex items-center gap-3">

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
              J
            </div>

            <div className="flex-1">
              <div className="flex justify-between">
                <h2 className="text-white font-semibold">
                  John Doe
                </h2>

                <span className="text-xs text-gray-400">
                  2m
                </span>
              </div>

              <p className="text-sm text-gray-400 truncate">
                Hey there 👋
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Sidebar;