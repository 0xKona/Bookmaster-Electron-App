import styled from "styled-components";

import { IoLibraryOutline, IoSearch, IoCheckmark, IoClose, IoHeart } from "react-icons/io5";

import MenuItem from "./menu-item";
import { NavOptionType } from "@renderer/store/slices/nav";

export interface ScreenOption {
    name: string;
    icon: JSX.Element;
    value: NavOptionType
}

const NavBar = () => {

    const screens: ScreenOption[] = [
        { name: "Search", icon: <IoSearch size={40}/>, value: "search"},
        { name: "Library", icon: <IoLibraryOutline size={40} />, value: "library"},
        { name: "Read Books", icon: <IoCheckmark size={40} />, value: "read"},
        { name: "Bad Books", icon: <IoClose size={40} />, value: "bad"},
        { name: "Favorites", icon: <IoHeart size={40}/>, value: "favorites"}
    ]

    return (
        <Container>
            {
                screens.map((option: ScreenOption) => (
                    <MenuItem option={option}/>
                ))
            }
        </Container>
    )
}

const Container = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    min-width: 100px;
    background-color: darkblue;
    display: flex;
    flex-direction: column;
    z-index: 999; /* Makes sure it stays on top of other elements */
`

export default NavBar;