import { useMemo, useState } from "react";
import type { Message } from "../../api";
import APIService from "../../services/api-Service";
import type { ChatViewProps } from "./ChatView";

const useChatViewViewModel = (props : ChatViewProps) => {
      const [message, setMessage] = useState<string | undefined>(props.config?.context);
      const [messages, setMessages] = useState<Message[]>([]);
    
      const sendMessage = async () => {
        if(message === "" || message === undefined) return;
        const timeStamp = Date.now();
        const result = await APIService.instance.chatApi.chat(
            {
                author: "user",
                timestamp: new Date(timeStamp).toISOString(),
                message: message
            }
        );

        setMessages(
            [...messages , result.data],
        );
        result.data
      }
    
      useMemo(() => {
        return sendMessage();
      }, [props]) 

      return {sendMessage, messages, message, setMessage, setMessages}
}

export default useChatViewViewModel;