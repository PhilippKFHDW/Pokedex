import { type ButtonProps, type IconButtonProps, type ImageProps} from "@chakra-ui/react";
import type { NavbarProps } from "../../components/Navbar";
import logo from "../../assets/logo.png"
import useSearch from "../../hooks/useSearch";
import { useNavigate } from "react-router-dom";
import usePokemonFilter from "../../hooks/usePokemonFilter";

const useLayoutViewModel = () => {
    const searchMethod = useSearch();
    const navigate = useNavigate();
    var icon: ImageProps = {
        src: logo,
        alt:"logo",
        boxSize: 10,
        objectFit: "contain"
    } 
    
    const result = usePokemonFilter("");
    
    const pokedexButton : ButtonProps = {
        name: "Pokémon",
        variant: "ghost",
        colorPalette: "teal",
        margin: 1,
        onClick: () => {console.log("Pokemon");}
    }

    const typeButton : ButtonProps = {
        name: "Types",
        variant: "ghost",
        colorPalette: "teal",
        margin: 1,
        onClick: () => {console.log("type");}
    }

    const iconButton : IconButtonProps = {
        name: "Logo",
        variant: "ghost",
        colorPalette: "teal",
        margin: 1,
        padding: 2,
        onClick: () => navigate("/")
        
    }
    
    const navbarprops: NavbarProps = 
    {
        icon: iconButton,
        title: "Pokédex",
        iconImage: icon,
        buttons: [pokedexButton, typeButton],
        searchMethod: searchMethod

    };

    

    return {navbarprops};
}

export default useLayoutViewModel;