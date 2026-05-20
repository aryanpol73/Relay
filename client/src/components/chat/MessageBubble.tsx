import { Check, Clock3, AlertCircle } from "lucide-react";

import { MessageStatus } from "../../store/messageStore";

type Props = {
  message: string;
  own?: boolean;
  status: MessageStatus;
};

const MessageBubble = ({
  message,
  own,
  status,
}: Props) => {
  const renderStatus = () => {
    switch (status) {
      case "queued":
        return (
          <div className="flex items-center gap-1 text-yellow-400 text-xs">
            <Clock3 size={14} />
            Queued
          </div>
        );

      case "sending":
        return (
          <div className="text-blue-400 text-xs">
            Sending...
          </div>
        );

      case "synced":
        return (
          <div className="flex items-center gap-1 text-green-400 text-xs">
            <Check size={14} />
            Synced
          </div>
        );

      case "failed":
        return (
          <div className="flex items-center gap-1 text-red-400 text-xs">
            <AlertCircle size={14} />
            Failed
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`flex ${
        own ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[350px]
          px-4
          py-3
          rounded-2xl
          text-white
          shadow-md
          ${
            own
              ? "bg-[#005c4b] rounded-br-md"
              : "bg-[#202c33] rounded-bl-md"
          }
        `}
      >
        <p>{message}</p>

        <div className="mt-2">
          {renderStatus()}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;