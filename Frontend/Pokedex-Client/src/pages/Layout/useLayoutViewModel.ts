import { type ButtonProps, type IconButtonProps, type IconProps, type ImageProps} from "@chakra-ui/react";
import type { NavbarProps } from "../../components/Navbar";
import logo from "../../assets/logo.png"
const useLayoutViewModel = () => {
    
    
    const handleSearchSubmit = (input: string) => {
        console.log(input);
    }
    
    var icon: ImageProps = {
        src: logo,
        alt:"logo",
        boxSize: 10,
        objectFit: "contain"
    } 
    
    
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
        onClick: () => {console.log("Main");
        }
    }
    
    const navbarprops: NavbarProps = 
    {
        icon: iconButton,
        title: "Pokédex",
        iconImage: icon,
        buttons: [pokedexButton, typeButton],
        searchMethod: handleSearchSubmit

    };

    

    return {navbarprops};
}

export default useLayoutViewModel;