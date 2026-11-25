import useMainPageViewModel from './useMainPageViewModel'
import { Flex, Stack } from '@chakra-ui/react';
import Search from '../../components/Search';

const MainPage = () => {
    const vm = useMainPageViewModel();
  return (
    <Stack gap={10} align={"flex-start"} boxShadow={"md"} rounded={"md"} padding={50}>
        <Flex>{...vm.heading}</Flex>
        <Search submit={vm.searchMethod}/>
    </Stack>
  )
}

export default MainPage