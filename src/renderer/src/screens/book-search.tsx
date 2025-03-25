import { Button, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { fetchBooks, FetchedBookData, setSearchQuery } from "../store/slices/search";
import styled from "styled-components";
import SearchResultCard from "@renderer/components/search-result";
import LoadingSpinner from "@renderer/components/utils/spinner";

const SearchPage = () => {

    const dispatch = useDispatch<AppDispatch>();
    const { books, loading } = useSelector((state: RootState) => state.search);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setSearchQuery(event.target.value));
    }

    const handleClickSearch = () => {
        dispatch(fetchBooks())
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleClickSearch();
        }
    }

    return (
        <>
            <SearchField>
            <TextField 
                id="outlined-basic" 
                label="Search books" 
                variant="outlined" 
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                sx={{
                    input: { color: 'white' },
                    label: { color: 'white' },
                    '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                            borderColor: 'white',
                        },
                        '&:hover fieldset': {
                            borderColor: 'white',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: 'white',
                        },
                    },
                    '& label.Mui-focused': {
                        color: 'white',
                    }
                }}
            />
                <Button variant="contained" onClick={handleClickSearch}>Search</Button>
            </SearchField>
            <ResultsContainer>
                { loading ? (
                        <LoadingSpinner />
                    ) : (
                        books.map((book: FetchedBookData) => (
                            <SearchResultCard key={book.key} book={book}/>
                        ))
                    )
                }
            </ResultsContainer>
        </>
    )
}

const SearchField = styled.div`
    display: flex;
    padding: 30px;
`

const ResultsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin: 20px;
    justify-content: flex-start;
`

export default SearchPage;