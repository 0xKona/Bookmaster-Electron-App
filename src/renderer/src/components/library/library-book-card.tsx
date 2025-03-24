import { BookData } from "@renderer/types/book"
import styled from "styled-components";
import BookImage from "../book-image";

interface Props {
    book: BookData;
    openDetails: (book: BookData) => void;
}

const BookCard = (props: Props) => {
    const { book } = props;

    const handleOpenDetails = () => {
        props.openDetails(book)
    }

    return (
        <Container>
            <BookImage title={book.title} cover_edition={book.cover_edition} size="L" height={300}/>
            <TitleText>{book.title}</TitleText>
            <p>{book.author_name}</p>
            <button onClick={handleOpenDetails}>Details</button>

        </Container>
    )
}

const Container = styled.div`
    width: 200px;
    max-height: 600px;
    margin: 10px;
    background-color: orange;
`

const TitleText = styled.p`
    font-weight: bolder;
`

export default BookCard;