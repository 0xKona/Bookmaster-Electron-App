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

    return (
        <>
            <SearchField>
                <TextField 
                    id="outlined-basic" 
                    label="Search books" 
                    variant="outlined" 
                    onChange={handleSearchChange}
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
`

const ResultsContainer = styled.div`
    /* background-color: orange; */
    margin: 20px;
`

export default SearchPage;