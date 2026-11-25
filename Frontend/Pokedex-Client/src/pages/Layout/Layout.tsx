import { Outlet } from "react-router-dom";
import useLayoutViewModel from "./useLayoutViewModel"
import Navbar from "../../components/Navbar";

const Layout = () => {
    const vm = useLayoutViewModel();
  return (
    <>
        <Navbar {...vm.navbarprops}/>
        <Outlet/>
    </>
  )
}

export default Layout