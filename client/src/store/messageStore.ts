import { create } from "zustand";

export type MessageStatus =
  | "queued"
  | "sending"
  | "synced"
  | "failed";

export type Message = {
  id: string;
  content: string;
  sender: string;
  status: MessageStatus;
};

type MessageStore = {
  messages: Message[];

  addMessage: (message: Message) => void;

  updateMessageStatus: (
    id: string,
    status: MessageStatus
  ) => void;
};

export const useMessageStore = create<MessageStore>(
  (set) => ({
    messages: [],

    addMessage: (message) =>
      set((state) => ({
        messages: [...state.messages, message],
      })),

    updateMessageStatus: (id, status) =>
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === id
            ? { ...msg, status }
            : msg
        ),
      })),
  })
);