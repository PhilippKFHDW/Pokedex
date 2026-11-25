import { AbsoluteCenter, Stack } from "@chakra-ui/react";

import useErrorPageViewModel from "./useErrorPageViewModel"

const ErrorPage = () => {
    const vm = useErrorPageViewModel();
  return (
    <AbsoluteCenter>
    <Stack gap={10} align={"flex-start"} boxShadow={"md"} rounded={"md"} padding={50}>
        {vm.message}
        {vm.button}
    </Stack>

    </AbsoluteCenter>
  )
}

export default ErrorPage