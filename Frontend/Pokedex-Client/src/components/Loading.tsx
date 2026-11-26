import { AbsoluteCenter, Spinner, Stack, Text } from '@chakra-ui/react'

const Loading = () => {
  return (
     <AbsoluteCenter>
        <Stack gap={10} align={"flex-start"} boxShadow={"md"} rounded={"md"} padding={50}>
            <Spinner size={"xl"}/>
        </Stack>
    </AbsoluteCenter>
  )
}

export default Loading