import { Outlet } from "react-router-dom";
import useLayoutViewModel from "./useLayoutViewModel"
import Navbar from "../../components/Navbar";
import { AbsoluteCenter } from "@chakra-ui/react";
import { Toaster } from "../../components/ui/toaster";
import { ChatProvider } from "../../components/ChatProvider/ChatProvider";

const Layout = () => {
    const vm = useLayoutViewModel();
  return (
    <>
        <Navbar {...vm.navbarprops}/>
        <AbsoluteCenter marginTop={1}>
            <ChatProvider>
                <Outlet/>
            </ChatProvider>
        </AbsoluteCenter>
        <Toaster/>
    </>
  )
}

export default Layout