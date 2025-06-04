import { Button, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import LibraryDetails from "@renderer/components/library/book-details";
import BookCard from "@renderer/components/library/library-book-card";
import { openAddCustomBook } from "@renderer/store/slices/custom-book";
import { SortBy, updateSetting } from "@renderer/store/slices/settings";
import { AppDispatch, RootState } from "@renderer/store/store";
import { BookData } from "@renderer/types/book";
import { UpdateSettingPayload } from "@renderer/types/settings";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import AddCustomBook from "./custom-books";

interface DetailsState {
    open: boolean;
    book: BookData | null;
}

type FilterType = 'READ' | 'BAD' | 'FAVORITES';

interface Props {
    books: BookData[];
    filter?: FilterType;
}

// type SortBy = "author" | "title";

const sortByOptions: SortBy[] = ["author", "title"];

const filterBooks = (books: BookData[], filter: FilterType): BookData[] => {
    return books.filter(book => {
        if (filter === "READ") return book.status === "READ";
        if (filter === "BAD") return book.status === "BAD";
        if (filter === "FAVORITES") return book.favorite;
        return false;
    });
};

const BookView = (props: Props) => {

    const { books } = props;

    const [details, setDetails] = React.useState<DetailsState>({open: false, book: null});

    const { settings: {sortBy}, nav: {currentNav}, customBooks: {open} } = useSelector((state: RootState) => state)

    // const { currentNav } = useSelector((state: RootState) => state.nav);

    const dispatch = useDispatch<AppDispatch>();

    React.useEffect(() => {
        handleCloseDetails()
    }, [currentNav])

    const handleOpenAddCustomBook = () => {
        dispatch(openAddCustomBook())
    }

    const handleCloseDetails = () => {
        setDetails({open: false, book: null})
    }

    const handleOpenDetails = (book: BookData) => {
        setDetails({open: true, book})
    }

    const handleSortByChange = (event: SelectChangeEvent) => {
        const payload: UpdateSettingPayload = {
            settingName: 'sort_by', 
            settingValue: event.target.value as SortBy
        }
        dispatch(updateSetting(payload))
    }

    const filteredAndSortedBooks = React.useMemo(() => {
        let updatedBooks = props.filter ? filterBooks(books, props.filter) : [...books];
    
        updatedBooks.sort((a: BookData, b: BookData) => {
            const aVal = sortBy === "author" ? a.author_name : a.title;
            const bVal = sortBy === "author" ? b.author_name : b.title;
            return aVal.localeCompare(bVal);
        });
    
        return updatedBooks;
    }, [books, props.filter, sortBy]);

    return (
        <Container>
            { details.open && details.book != null ? (
                <LibraryDetails closeDetails={handleCloseDetails} bookData={details.book}/>
            ) : (
                <> 
                { open ? (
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
                                            color: '#FE83C6', // pink icon
                                        },
                                        '&::before': {
                                            borderBottom: '1px solid #FA4EAB', // pink underline
                                        },
                                        '&:hover::before': {
                                            borderBottom: '2px solid #FE83C6', // brighter pink on hover
                                        },
                                        '&::after': {
                                            borderBottom: '2px solid #FE83C6', // underline when focused
                                        }
                                    }}
                                >
                                    {sortByOptions.map((sortByOption: SortBy) => (
                                        <MenuItem 
                                            key={sortByOption}
                                            value={sortByOption}
                                        >
                                            {sortByOption[0].toUpperCase() + sortByOption.slice(1)}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            <Button 
                                onClick={handleOpenAddCustomBook} 
                                sx={{ 
                                    mb: 2, 
                                    color: '#FFF2F9', 
                                    borderColor: '#FA4EAB',
                                    '&:hover': { backgroundColor: '#FA4EAB', color: '#323232' }
                                }}
                                variant="outlined"
                            >Add Custom Book</Button>
                        </OptionsContainer>
                        <BooksWrapper>
                            { filteredAndSortedBooks.map((book: BookData) => (
                                <BookCard key={book.key} book={book} openDetails={handleOpenDetails} />
                            ))}
                        </BooksWrapper>
                    </>
                    )  
                }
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

export default BookView;