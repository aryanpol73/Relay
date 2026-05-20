import { useEffect, useState } from "react";

const ConnectionStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);

    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);

    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);

      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    <div
      className={`
        px-3
        py-1
        rounded-full
        text-xs
        font-medium
        transition
        ${
          isOnline
            ? "bg-green-500/20 text-green-400"
            : "bg-yellow-500/20 text-yellow-400"
        }
      `}
    >
      {isOnline ? "Synced" : "Offline Mode"}
    </div>
  );
};

export default ConnectionStatus;