
import {
  createContext,
  useState,
  type ReactNode,
} from "react";
import { ChatContext } from "../../hooks/useChat";
import { ChatDrawer } from "./ChatDrawer";
import type { ChatConfig } from "../../types/ChatContextType";


export function ChatProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatConfig, setChatConfig] = useState<ChatConfig | null>(null);
  const openChat = (config?: ChatConfig) =>  {
    setIsChatOpen(true);
    setChatConfig(config ?? {context: ""});
  } 
  const closeChat = () => setIsChatOpen(false);

  return (
    <ChatContext.Provider
      value={{ openChat, closeChat, isChatOpen , chatConfig}}
    >
      {children}
      <ChatDrawer />
    </ChatContext.Provider>
  );
}

