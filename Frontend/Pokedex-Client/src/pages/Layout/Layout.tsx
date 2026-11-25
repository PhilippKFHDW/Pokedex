import { Outlet } from "react-router-dom";
import useLayoutViewModel from "./useLayoutViewModel"
import Navbar from "../../components/Navbar";
import { AbsoluteCenter } from "@chakra-ui/react";

const Layout = () => {
    const vm = useLayoutViewModel();
  return (
    <>
        <Navbar {...vm.navbarprops}/>
        <AbsoluteCenter>
            <Outlet/>
        </AbsoluteCenter>
    </>
  )
}

export default Layout