import React from 'react'
import usePokemonPageViemodel from './usePokemonPageViewModel'
import Loading from '../../components/Loading'
import { Box, Button, Center, Flex, Grid, GridItem, Heading, IconButton, Image, Stack, Text, VStack } from '@chakra-ui/react'
import { useChat } from '../../hooks/useChat'

const PokemonPage = () => {
    const vm = usePokemonPageViemodel()
   
    if(vm.isLoading) return <Loading/>

  return (
    <Grid
        w={800}
        boxShadow={"md"} rounded={"md"} padding={5} margin={10}
        templateRows={"repeat(5, 1fr)"}
        templateColumns={"repeat(5, 1fr)"}
        gap={5}
    >
        <GridItem rowStart={1} colStart={1} rowSpan={2} colSpan={1}>
            <Image src={vm.pokemon.spriteUrl} background={'white'} 
            boxShadow={"md"} rounded={"md"} padding={5}
            />
        </GridItem>
        <GridItem boxShadow={"md"} rounded={"md"} padding={1} colStart={2} colSpan={2} rowStart={1} >
            <Flex
                w="100%"
                h="100%"
                justify="center"
                align="center"
            >
                <Text textAlign="center">
                    {vm.header}
                </Text>
            </Flex>
        </GridItem>
        <GridItem rowStart={2} colStart={2} colSpan={2}
        boxShadow={"md"} rounded={"md"} padding={1}
        >
             <Flex
                w="100%"
                h="100%"
                justify="center"
                align="center"
            >
                <Text textAlign="center">
                    {vm.pokemon.description}
                </Text>
            </Flex>
        </GridItem>


        <GridItem boxShadow={"md"} rounded={"md"} padding={1} rowStart={4} colStart={1} rowSpan={2} colSpan={2}>
            <Flex
                w="100%"
                h="100%"
                justify="center"
                align="center"
            >
                <Text textAlign="center">
                    {vm.pokemon.flavorText}
                </Text>
            </Flex>
        </GridItem>
        <GridItem boxShadow={"md"} rounded={"md"} padding={1} rowStart={3} colStart={1} rowSpan={1} colSpan={3}>
            <Flex gap={5}
                w="100%"
                h="100%"
                justify="center"
                align="center"
            >
                <Text>Abilities: </Text>
                {vm.abilities}
            </Flex>
        </GridItem>

        <GridItem rowStart={4} rowSpan={2} colSpan={2}>
            <Stack gap={5} padding={1}>
                <Box  boxShadow={"md"} rounded={"md"} w={"1/1"} height={50}>
                    <Flex gap={5}
                        w="100%"
                        h="100%"
                        justify="center"
                        align="center"
                    >
                        <Text>Type: </Text>
                        {vm.types}
                    </Flex>
                </Box>
                
                <Box  boxShadow={"md"} rounded={"md"} w={"1/1"} height={50}>
                    <Flex gap={5}
                        w="100%"
                        h="100%"
                        justify="center"
                        align="center"
                    >
                        <Text>Height: </Text>
                        {vm.formattedHeight}
                    </Flex>
                </Box>
            </Stack>
           
        </GridItem>

        <GridItem boxShadow={"md"} rounded={"md"} padding={1} rowStart={1} colStart={4} rowSpan={3} colSpan={2} >
            <Box 
                overflowY={'auto'}
                maxH={"200px"}
            >
                <VStack align={"stretch"} gap={1}>
                    {vm.moves}
                </VStack>

            </Box>
        </GridItem>
        <GridItem rowStart={4} colStart={5} rowSpan={2}>
             <Flex
          justify="center"
          align="center"
          w="100%"
          h="100%"
        >
            <IconButton {...vm.iconButtonProps}/>
        </Flex>
        </GridItem>
    </Grid>
  )
}

export default PokemonPage