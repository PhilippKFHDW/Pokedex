import type { Move } from '../api'
import { Card, Button, Stack, Field, Flex, Text, Spacer, Icon, Image } from '@chakra-ui/react';
import capitalize from '../utils/capitalize';
import { pokemonTypeMap, type PokemonType } from '../utils/pokemonTypeMap';


interface MoveCardProps {
    move: Move;
    back: () => void;
}

const MoveCard = ({move, back} : MoveCardProps) => {
    const typeimage = pokemonTypeMap[move.type?.name as PokemonType];
  return (
    <Card.Root width="320px">
        <Card.Header>
            <Card.Title mt="2">
                <Flex gap={1} justify={"center"} align={"start"} width={"100%"} flexShrink={0}>
                    {capitalize(move.name)}
                    <Spacer/>
                    <Image src={typeimage} boxSize={"30px"}/>
                </Flex>
            </Card.Title>
            <Card.Description>
                {move.flavorText}
            </Card.Description>
        </Card.Header>  
        <Card.Body gap="2">
            <Stack gap={2} w={"full"}>
                <Field.Root>
                    <Flex gap={1} justify={"center"} align={"start"} width={"100%"} flexShrink={0}>
                        <Text>
                            Power: {move.power}
                        </Text>
                        <Spacer/>
                        <Text>
                            Accuracy: {move.accuracy}
                        </Text>
                    </Flex>
                </Field.Root>
                <Field.Root>
                    <Flex gap={1} justify={"center"} align={"start"} width={"100%"} flexShrink={0}>
                        <Text>
                            Power Points: {move.pp}
                        </Text>
                        <Spacer/>
                        <Text>
                            Priority: {move.priority}
                        </Text>
                    </Flex>
                </Field.Root>
            </Stack>
        </Card.Body>
        <Card.Footer justifyContent="flex-end">
            <Button variant="subtle" colorPalette={"teal"} onClick={back}>Back</Button>
        </Card.Footer>
    </Card.Root>
  )
}

export default MoveCard