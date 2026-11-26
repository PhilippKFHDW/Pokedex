import { InputGroup, Input, Box } from '@chakra-ui/react';
import { useState } from 'react';
import { LuSearch } from 'react-icons/lu';
import FilterdSuggestions from './FilterdSuggestions';

interface SearchProps {
    submit:(input: string) => void;
}

const Search = ({submit} : SearchProps) => {
   const [input, setInput] = useState<string>("");

   const handleSubmit = (e: React.KeyboardEvent) => {
    if(e.key === "Enter")
        submit(input);
   }

   const handleFilterSubmit = (input: string) => {
        setInput("");
        submit(input);
   }

  return (
    <Box position={"relative"} width={"100%"} flex={1} alignSelf={"center"}>
        <InputGroup startElement={<LuSearch/>}>
            <Input type='text' placeholder='Search' value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleSubmit}/>
        </InputGroup>
        {
            input ? <FilterdSuggestions input={input} onClick={handleFilterSubmit}/> : <></>
        } 
    </Box>
    
  )
}

export default Search