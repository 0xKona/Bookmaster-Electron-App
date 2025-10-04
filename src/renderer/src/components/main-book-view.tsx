import { Button, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material'
import LibraryDetails from '@renderer/components/library/book-details'
import BookCard from '@renderer/components/library/library-book-card'
import { openAddCustomBook } from '@renderer/store/slices/custom-book'
import { SortBy, updateSetting } from '@renderer/store/slices/settings'
import { AppDispatch, RootState } from '@renderer/store/store'
import { BookData } from '@renderer/types/book'
import { UpdateSettingPayload } from '@renderer/types/settings'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import AddCustomBook from './custom-books'
import { NavOptionType } from '@renderer/store/slices/nav'
import LibrarySearch from './utils/library-search'

interface DetailsState {
  open: boolean
  book: BookData | null
}

interface Props {
  books: BookData[]
  screen: NavOptionType
}

const sortByOptions: SortBy[] = ['author', 'title', 'rating']

const screenFilter = (books: BookData[], screen: NavOptionType): BookData[] => {
  return books.filter((book) => {
    if (screen === 'library') return book.status !== 'READ'
    if (screen === 'read') return book.status === 'READ'
    if (screen === 'bad') return book.status === 'BAD'
    if (screen === 'favorites') return book.favorite
    return true
  })
}

const BookView = (props: Props): JSX.Element => {
  const { books, screen } = props

  const [details, setDetails] = React.useState<DetailsState>({ open: false, book: null })
  const [searchTerm, setSearchTerm] = React.useState<string>('')

  const {
    settings: { sortBy },
    nav: { currentNav },
    customBooks: { open }
  } = useSelector((state: RootState) => state)

  const dispatch = useDispatch<AppDispatch>()

  React.useEffect(() => {
    handleCloseDetails()
  }, [currentNav])

  // Update default sort by depending on screen
  React.useEffect(() => {
    // Automatically set a sensible default sort when switching screens.
    // On the "read" screen we prefer sorting by rating, otherwise default to title.
    const desiredSort: SortBy = screen === 'read' ? 'rating' : 'title'
    if (sortBy !== desiredSort) {
      const payload: UpdateSettingPayload = {
        settingName: 'sort_by',
        settingValue: desiredSort
      }
      dispatch(updateSetting(payload))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen])

  const handleOpenAddCustomBook = (): void => {
    dispatch(openAddCustomBook())
  }

  const handleCloseDetails = (): void => {
    setDetails({ open: false, book: null })
  }

  const handleOpenDetails = (book: BookData): void => {
    setDetails({ open: true, book })
  }

  const handleSortByChange = (event: SelectChangeEvent): void => {
    const payload: UpdateSettingPayload = {
      settingName: 'sort_by',
      settingValue: event.target.value as SortBy
    }
    dispatch(updateSetting(payload))
  }

  const filteredAndSortedBooks = React.useMemo(() => {
    const preFiltered: BookData[] = screenFilter(books, screen)
    const search = searchTerm.trim().toLowerCase()

    const matchesSearch = (book: BookData): boolean => {
      if (!search) return true
      if (book.title && book.title.toLowerCase().includes(search)) return true
      if (book.author_name) {
        if (Array.isArray(book.author_name)) {
          if (book.author_name.join(' ').toLowerCase().includes(search)) return true
        } else if (String(book.author_name).toLowerCase().includes(search)) {
          return true
        }
      }
      return false
    }

    const finalList = preFiltered.filter(matchesSearch)

    finalList.sort((a: BookData, b: BookData) => {
      // When sorting by rating, sort descending (highest rated first).
      if (sortBy === 'rating') {
        const aRated = typeof a.rated === 'number' ? a.rated : 0
        const bRated = typeof b.rated === 'number' ? b.rated : 0
        if (bRated !== aRated) return bRated - aRated
        // fallback to title if ratings are equal
        return String(a.title || '').localeCompare(String(b.title || ''))
      }

      const aVal =
        sortBy === 'author'
          ? Array.isArray(a.author_name)
            ? a.author_name.join(' ')
            : a.author_name
          : a.title
      const bVal =
        sortBy === 'author'
          ? Array.isArray(b.author_name)
            ? b.author_name.join(' ')
            : b.author_name
          : b.title
      return (String(aVal) || '').localeCompare(String(bVal) || '')
    })

    return finalList
  }, [books, screen, sortBy, searchTerm])

  function handleSearch(newSearchTerm: string): void {
    setSearchTerm(newSearchTerm)
  }

  return (
    <Container>
      {details.open && details.book != null ? (
        <LibraryDetails closeDetails={handleCloseDetails} bookData={details.book} />
      ) : (
        <>
          {open ? (
            <AddCustomBook />
          ) : (
            <>
              <OptionsContainer>
                <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                  <InputLabel
                    id="sort-select-label"
                    sx={{ color: '#FE83C6' }} // pink accent for label
                  >
                    Sort By
                  </InputLabel>
                  <Select
                    labelId="sort-select-label"
                    value={sortBy}
                    onChange={handleSortByChange}
                    label="Sort By"
                    sx={{
                      color: '#FFFFFF', // white text
                      '& .MuiSelect-icon': {
                        color: '#FE83C6' // pink icon
                      },
                      '&::before': {
                        borderBottom: '1px solid #FA4EAB' // pink underline
                      },
                      '&:hover::before': {
                        borderBottom: '2px solid #FE83C6' // brighter pink on hover
                      },
                      '&::after': {
                        borderBottom: '2px solid #FE83C6' // underline when focused
                      }
                    }}
                  >
                    {sortByOptions.map((sortByOption: SortBy) => (
                      <MenuItem key={sortByOption} value={sortByOption}>
                        {sortByOption[0].toUpperCase() + sortByOption.slice(1)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <LibrarySearch value={searchTerm} handleSearch={handleSearch} />
                <Button
                  onClick={handleOpenAddCustomBook}
                  sx={{
                    mb: 2,
                    color: '#FFF2F9',
                    borderColor: '#FA4EAB',
                    '&:hover': { backgroundColor: '#FA4EAB', color: '#323232' }
                  }}
                  variant="outlined"
                >
                  Add Custom Book
                </Button>
              </OptionsContainer>
              <BooksWrapper>
                {filteredAndSortedBooks.map((book: BookData) => (
                  <BookCard key={book.key} book={book} openDetails={handleOpenDetails} />
                ))}
              </BooksWrapper>
            </>
          )}
        </>
      )}
    </Container>
  )
}

const Container = styled.div`
  width: 100%;
  flex-grow: 1;
  padding: 2% 0 0 5%;
`

const OptionsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding-right: 10%;
`

const BooksWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  min-width: 100%;
`

export default BookView
