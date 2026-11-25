import { Outlet } from "react-router-dom";
import useLayoutViewModel from "./useLayoutViewModel"

const Layout = () => {
    const vm = useLayoutViewModel();
  return (
    <Outlet/>
  )
}

export default Layout