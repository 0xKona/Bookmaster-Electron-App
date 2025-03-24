import LibraryDetails from "@renderer/components/library/book-details";
import BookCard from "@renderer/components/library/library-book-card";
import { RootState } from "@renderer/store/store";
import { BookData } from "@renderer/types/book";
import React from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";

interface DetailsState {
    open: boolean;
    book: BookData | null;
}

const LibraryHome = () => {

    const { books } = useSelector((state: RootState) => state.library);
    const [details, setDetails] = React.useState<DetailsState>({open: false, book: null});

    const handleCloseDetails = () => {
        setDetails({open: false, book: null})
    }

    const handleOpenDetails = (book: BookData) => {
        setDetails({open: true, book})
    }

    return (
        <Container>
            { details.open && details.book != null ? (
                <div>
                    <LibraryDetails closeDetails={handleCloseDetails} bookData={details.book}/>
                </div>
            ) : (
                <>
                    <div>Library</div>
                    <BooksWrapper>
                        { books.map((book: BookData) => (
                            <BookCard book={book} openDetails={handleOpenDetails}/>
                        ))}
                    </BooksWrapper>
                </>
            )}
        </Container>

    )
}

const Container = styled.div`
    width: 100%;
    padding: 2% 0 0 5%;
`

const BooksWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    min-width: 100%;
    background-color: green;
`

export default LibraryHome;