import { useSelector } from 'react-redux'
import { RootState } from '@renderer/store/store'
import SearchPage from './book-search'
import BookView from '@renderer/components/main-book-view'

const ScreenRouter = (): JSX.Element => {
  const { currentNav } = useSelector((state: RootState) => state.nav)
  const { books } = useSelector((state: RootState) => state.library)

  switch (currentNav) {
    case 'search':
      return <SearchPage />
    case 'library':
      return <BookView books={books} screen="library" />
    case 'read':
      return <BookView books={books} screen="read" />
    case 'bad':
      return <BookView books={books} screen="bad" />
    case 'favorites':
      return <BookView books={books} screen="favorites" />

    default:
      return <SearchPage />
  }
}

export default ScreenRouter
