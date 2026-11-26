import { createContext, useContext } from "react";
import type { ChatContextType } from "../types/ChatContextType";

export function useChat() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error(
      "useChat must be used within ChatProvider"
    );
  }

  return context;
}


export const ChatContext = createContext<ChatContextType | null>(null);

