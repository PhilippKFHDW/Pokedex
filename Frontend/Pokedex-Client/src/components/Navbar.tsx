import { Button, Flex, Heading, Icon, IconButton, Image, Spacer, type ButtonProps, type IconButtonProps, type ImageProps} from '@chakra-ui/react'
import  { type ReactNode } from 'react'
import Search from './Search'

export interface NavbarProps {
    icon: IconButtonProps,
    title: string,
    iconImage: ImageProps
    buttons: ButtonProps[],
    searchMethod: (input: string) => void
}

const Navbar = ({icon,title,iconImage, buttons, searchMethod}: NavbarProps) => {

  return (
    <Flex gap={3} marginX={1} boxShadow={"0px 4px 8px -2px rgba(0, 0, 0, 0.15)"} >
        <IconButton {...icon} >
            <Image {...iconImage}/>
            <Heading color={'teal.300'} margin={1} alignSelf={'center'}>{title}</Heading>
        </IconButton>
        {buttons.map(item => <Button {...item}>{item.name}</Button>)}
        <Spacer/>
        <Search submit={searchMethod}/>
    </Flex>
  )
}

export default Navbar