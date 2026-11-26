import { useNavigate, useParams } from "react-router-dom";
import useData from "../../hooks/useData";
import { APIToggle } from "../../types/RequestConfig";
import { toaster } from "../../components/ui/toaster";
import { useEffect } from "react";
import type { Move, Pokemon } from "../../api";
import capitalize from "../../utils/capitalize";
import { Box, Button, Center, Flex, Image, Spacer, Text, type IconButtonProps } from "@chakra-ui/react";
import { pokemonTypeMap, type PokemonType } from "../../utils/pokemonTypeMap";
import { useChat } from "../../hooks/useChat";
import vs from "../../assets/vs.png";

const usePokemonPageViemodel = () => {
    const {input} = useParams();
    const { openChat } = useChat();
    const navigate =useNavigate();
    const {data, error, isLoading = true} = useData({apiToggle: APIToggle.PokemonApi, 
        requestId: input ?? "", request: input, holdingTimeInMinute: 60});

        
        
    
    useEffect (() => {
        if(error) {
            navigate("/")
            toaster.create({
                title: "Error!",
                description: "Pokémon not found",
                type: "error"
            })
        }
    }, [error])


    
    const pokemon = data?.data as Pokemon;
    const header = "Nr. " + (pokemon?.id ?? "") + " / " + (pokemon?.name ? capitalize(pokemon?.name) : "");
    
    const howToBattleChat = () => {
        const context: string = `What is the best way to battle against the Pokemon ${capitalize(pokemon.name)}`

        openChat({
            context: context
        })
    }

    const showMoveInformation = (move: Move) => {
        navigate("/move" , {
            state: {
                move: move,
                pokemonName: pokemon.name
            }
        })
    }

    var abilities;
    if(pokemon?.abilities) {
        abilities = pokemon.abilities?.length > 0 ? 
        pokemon.abilities?.map((ability, index) => {
            return <Text textAlign={"center"} key={index}>
                {capitalize(ability.name)}
            </Text>
        })
        : <></>
    }
    else {
        abilities = <></>
    }

    var types;

    if(pokemon?.types) {
        types = pokemon.types?.length > 0 ? 
        pokemon.types?.map((type, index) => {
            return (
                <Flex gap={1}>
                    <Text textAlign={"center"} key={index}>
                        {capitalize(type.name)} 
                    </Text>
                    <Image src={pokemonTypeMap[type.name as PokemonType]} w={6}/>
                </Flex>
            );
        })
        : <></>
    }
    else {
        types = <></>
    }

    var moves;

    if(pokemon?.moves) {
        moves = pokemon.moves.map((move, index) => {
            return (
            <Button variant={"subtle"} onClick={() => showMoveInformation(move)} height={50} boxShadow={"xs"} key={index}>
                <Flex gap={1} justify={"center"} align={"start"} width={"100%"} flexShrink={0}>
                    <Image src={pokemonTypeMap[move.type?.name as PokemonType]} w={5} marginLeft={0}/>
                    <Text >
                        {capitalize(move.name)}
                    </Text>
                    <Spacer/>
                    <Text marginRight={0}>
                        Power {move.power}
                    </Text>
                 </Flex>
            </Button>
           
            );
            
            
        })
    }
    else {
        moves = <></>
    }
    
    var formattedHeight;
    pokemon?.height ? formattedHeight = `${(pokemon.height / 10).toFixed(1)} m` : "";

    const iconButtonProps: IconButtonProps = {
        children: <Image src={vs} alt="logo" boxSize={64} objectFit = "contain" />,
        onClick: howToBattleChat,
        boxSize: "100px",
        background: "transparent",
        variant: "subtle"
    } 

    return {header, abilities, types, moves, formattedHeight, pokemon, isLoading, iconButtonProps}
}

export default usePokemonPageViemodel;
