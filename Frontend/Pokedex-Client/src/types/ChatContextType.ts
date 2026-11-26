export interface ChatContextType {
  openChat: (congig?: ChatConfig) => void;
  closeChat: () => void;
  isChatOpen: boolean;
  chatConfig: ChatConfig | null;
}

export interface ChatConfig {
    context: string;
}