
import {
  Drawer,
  CloseButton,
  Portal,
} from "@chakra-ui/react";


import { useChat } from "../../hooks/useChat";
import { ChatView } from "../../pages/ChatView/ChatView";

export function ChatDrawer() {
  const { isChatOpen, closeChat, chatConfig } = useChat();
    console.log(isChatOpen);
    
  return (
    <Drawer.Root open={isChatOpen} size={"lg"} closeOnEscape 
        onOpenChange={(details) => {
        if (!details.open) {
            closeChat();
        }
    }}
    >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner padding="4">
          <Drawer.Content rounded="md">
            <Drawer.Header>
              <Drawer.Title>AI Battle Information</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <ChatView config={chatConfig}/>
            </Drawer.Body>
            <Drawer.Footer>
            </Drawer.Footer>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" onClick={closeChat} onKeyDown={e => e.key === '' ? closeChat : null}/>
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
