import { VStack, Box, Text } from '@chakra-ui/react';
import React from 'react'
import usePokemonFilter from '../hooks/usePokemonFilter';

interface FilterdSuggestionsProps {
    input: string;
    onClick: (suggestion: string) => void;
}

const FilterdSuggestions = ({input, onClick} : FilterdSuggestionsProps) => {
    const {pokemonSuggestions} = usePokemonFilter(input);


  return (
          <VStack
            position="absolute"
            top="100%"
            left="0"
            width="100%"
            gap={0}
            align="stretch"
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="md"
            boxShadow="md"
            zIndex={1000}
        >
        {pokemonSuggestions.map((name) => (
          <Box
            key={name}
            px={3}
            py={2}
            cursor="pointer"
            _hover={{ bg: "gray.100" }}
            onClick={() => onClick(name)}
          >
            <Text>{name}</Text>
          </Box>
        ))}
      </VStack>

  )
}

export default FilterdSuggestions