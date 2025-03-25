import LibraryDetails from "@renderer/components/library/book-details";
import BookCard from "@renderer/components/library/library-book-card";
import { BookData } from "@renderer/types/book";
import React from "react";
import styled from "styled-components";

interface DetailsState {
    open: boolean;
    book: BookData | null;
}

type FilterType = 'READ' | 'BAD' | 'FAVORITES';

interface Props {
    books: BookData[];
    filter?: FilterType;
}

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

    const handleCloseDetails = () => {
        setDetails({open: false, book: null})
    }

    const handleOpenDetails = (book: BookData) => {
        setDetails({open: true, book})
    }

    const filteredBooks = props.filter ? filterBooks(books, props.filter) : books;

    return (
        <Container>
            { details.open && details.book != null ? (
                <LibraryDetails closeDetails={handleCloseDetails} bookData={details.book}/>
            ) : (
                <>
                    <div>Library</div>
                    <BooksWrapper>
                        { filteredBooks.map((book: BookData) => (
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
    flex-grow: 1;
    padding: 2% 0 0 5%;
`

const BooksWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    min-width: 100%;
    background-color: green;
`

export default BookView;