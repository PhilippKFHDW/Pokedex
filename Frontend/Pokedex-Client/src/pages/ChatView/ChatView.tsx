
import {
  Box,
  VStack,
  HStack,
  Input,
  IconButton,
  Text,
} from "@chakra-ui/react";

import { FiSend } from "react-icons/fi";
import useChatViewViewModel from "./useChatViewViewModel";
import type { ChatConfig } from "../../types/ChatContextType";

export interface ChatViewProps {
  config: ChatConfig | null
}

export function ChatView(props: ChatViewProps) {
  const vm = useChatViewViewModel(props);
  return (
    <VStack h="100%" gap={0}>
      
      <VStack
        flex="1"
        w="100%"
        overflowY="auto"
        align="stretch"
        p={4}
        gap={3}
      >
        {vm.messages.map((msg) => (
          <HStack
            key={msg.timestamp}
            justify={
              msg.author === "user"
                ? "flex-end"
                : "flex-start"
            }
          >
            <Box
              maxW="80%"
              bg={
                msg.author === "user"
                  ? "blue.500"
                  : "gray.100"
              }
              color={
                msg.author === "user"
                  ? "white"
                  : "black"
              }
              p={3}
              borderRadius="lg"
            >
              <Text fontSize="sm">{msg.message}</Text>
            </Box>
          </HStack>
        ))}
      </VStack>

      <HStack
        w="100%"
        p={3}
        borderTop="1px solid"
        borderColor="gray.200"
      >
        <Input
          placeholder="Write message..."
          value={vm.message}
          onChange={(e) => vm.setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") vm.sendMessage();
          }}
        />

        <IconButton
          aria-label="Send Message"
          colorScheme="blue"
          onClick={vm.sendMessage}
        ><FiSend/></IconButton>
      </HStack>
    </VStack>
  );
}
