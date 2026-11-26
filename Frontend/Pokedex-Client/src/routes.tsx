import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout/Layout";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import MainPage from "./pages/MainPage/MainPage";
import PokemonPage from "./pages/PokemonPage/PokemonPage";

const router = createBrowserRouter([
    {
        path:"/",
        element: <Layout/>,
        errorElement: <ErrorPage/>,
        children: [
            {index: true, element: <MainPage/>},
            {path: "pokemon/:input", element: <PokemonPage/>}
        ]
    }
])

export default router;