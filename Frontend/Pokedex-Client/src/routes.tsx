import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout/Layout";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import MainPage from "./pages/MainPage/MainPage";
import PokemonPage from "./pages/PokemonPage/PokemonPage";
import MovePage from "./pages/MovePage/MovePage";


const router = createBrowserRouter([
    {
        path:"/",
        element: <Layout/>,
        errorElement: <ErrorPage/>,
        children: [
            {index: true, element: <MainPage/>},
            {path: "pokemon/:input", element: <PokemonPage/>},
            {path: "move", element: <MovePage/>}
        ]
    }
])

export default router;