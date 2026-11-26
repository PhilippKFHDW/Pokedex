import { InputGroup, Input } from '@chakra-ui/react';
import { useState } from 'react';
import { LuSearch } from 'react-icons/lu';
import usePokemonFilter from '../hooks/usePokemonFilter';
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


  return (
    <>
        <InputGroup flex={1} startElement={<LuSearch/>}>
            <Input type='text' placeholder='Search' value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleSubmit}/>
        </InputGroup>
        {
            input ? <FilterdSuggestions input={input} onClick={submit}/> : <></>
        } 
    </>
    
  )
}

export default Search