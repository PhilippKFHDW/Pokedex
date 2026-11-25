import { Text } from "@chakra-ui/react";
import type { ReactNode } from "react";
import useSearch from "../../hooks/useSearch";

const useMainPageViewModel = () => {
    const searchMethod = useSearch();
    const titleLetters = ["P", "o" , "K", "é", "d", "E" , "x"];

    const middle = (titleLetters.length -1) / 2;

    const heading = titleLetters.map((letter,index) => {
        const x = index - middle;
        const y = Math.pow(x,2) * 1.5;

        return <Text
            key={index}
            fontSize={"6xl"}
            color={"teal.300"}
            fontWeight={"extrabold"}
            WebkitTextStroke="3px black"
            transform={`translateY(${y}px)`}
        > {letter} </Text>
        
    }) 


    return {heading, searchMethod};
}

export default useMainPageViewModel;