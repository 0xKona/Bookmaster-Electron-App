import styled from "styled-components";
import { ScreenOption } from "./navbar";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@renderer/store/store";
import { setNav } from "@renderer/store/slices/nav";

interface Props {
    option: ScreenOption
}

const MenuItem = (props: Props) => {

    const dispatch = useDispatch<AppDispatch>();
    const { currentNav } = useSelector((state: RootState) => state.nav);

    const handleClick = () => {
        dispatch(setNav(props.option.value));
    }

    const isSelected = currentNav === props.option.value;
    
    return (
        <Container onClick={handleClick} isSelected={isSelected}>
            {props.option.icon}
            <p>{props.option.name}</p>
        </Container>
    )
}

const Container = styled.div<{ isSelected: boolean }>`
    width: 100%;
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${props => props.isSelected ? "#FA4EAB" : "none"};
`

export default MenuItem;