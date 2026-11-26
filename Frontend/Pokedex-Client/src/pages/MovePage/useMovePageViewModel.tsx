import { useLocation, useNavigate } from "react-router-dom";

const useMovePageViewModel = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const {move, pokemonName} = location.state || {}

    if(!move || !pokemonName) navigate("/");

    const back = () => {
        navigate(`/pokemon/${pokemonName}`);
    }


    return {back, move}

}

export default useMovePageViewModel;