import styled from 'styled-components'
import NavBar from './components/nav/navbar'
import ScreenRouter from './screens/screen-router'
import React from 'react'
import { useDispatch } from 'react-redux'
import { AppDispatch } from './store/store'
import { loadBooks } from './store/slices/library'
import { loadSetting } from './store/slices/settings'

const App = (): JSX.Element => {
  const dispatch = useDispatch<AppDispatch>()

  const initializeSettings = (): void => {
    dispatch(loadSetting('sort_by'))
    // Add more if needed / when settings are added to app
  }

  React.useEffect(() => {
    initializeSettings()
    dispatch(loadBooks())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
`

const ScreenView = styled.div`
  min-height: 100%;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  margin-left: 100px;
`

export default App
