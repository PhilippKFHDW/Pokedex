import { Outlet } from "react-router-dom";
import useLayoutViewModel from "./useLayoutViewModel"
import Navbar from "../../components/Navbar";
import { AbsoluteCenter } from "@chakra-ui/react";
import { Toaster } from "../../components/ui/toaster";

const Layout = () => {
    const vm = useLayoutViewModel();
  return (
    <>
        <Navbar {...vm.navbarprops}/>
        <AbsoluteCenter marginTop={1}>
            <Outlet/>
        </AbsoluteCenter>
        <Toaster/>
    </>
  )
}

export default Layout