import styled from "styled-components"
import NavBar from "./components/nav/navbar"
import ScreenRouter from "./screens/screen-router"

const App = (): JSX.Element => {

  return (
    <AppWrapper>
      <NavBar />
      <ScreenView>
        <ScreenRouter />
      </ScreenView>
    </AppWrapper>
  )
}

const AppWrapper = styled.div`
  display: flex;
  min-width: 100%;
  max-width: 100%;
  flex-grow: 1;
`;

const ScreenView = styled.div`
  min-height: 100%;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;

export default App
