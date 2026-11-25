import { Button } from "@chakra-ui/react";
import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router-dom";

const useErrorPageViewModel = () => {
    const navigate = useNavigate();
    const error = useRouteError();

    var message = isRouteErrorResponse(error)
    ? error.statusText || error.data?.message
    : error instanceof Error
    ? error.message
    : "An unknown Error occurred!"

    const button = 
    <Button
        name="return"
        variant={"outline"}
        padding={5}
        colorPalette={"teal"}
        onClick={() => navigate("/")}
    >
        Return
    </Button>


    if(message === "Not Found") {
        message = "404 Pokémon Not Found"
    }

    return {message, button};
}

export default useErrorPageViewModel;