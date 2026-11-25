import useMainPageViewModel from './useMainPageViewModel'
import { Flex, Heading, Stack } from '@chakra-ui/react';
import Search from '../../components/Search';

const MainPage = () => {
    const vm = useMainPageViewModel();
  return (
    <Stack gap={10} align={"flex-start"} boxShadow={"md"} rounded={"md"} padding={50}>
        <Flex>{...vm.heading}</Flex>
        <Search submit={() => {}}/>
    </Stack>
  )
}

export default MainPage