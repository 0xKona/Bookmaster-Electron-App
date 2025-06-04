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
        <Container onClick={handleOpenDetails}>
            <BookImage title={book.title} cover_edition={book.cover_edition} custom={book.custom} size="L" height={300}/>
            <TitleText>{book.title}</TitleText>
            <AuthorText>{book.author_name}</AuthorText>
        </Container>
    )
}

const Container = styled.div`
    width: 200px;
    max-height: 600px;
    margin: 10px;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: transform 0.3s ease;

    &:hover {
        transform: translateY(-2px);
    }
`

const AuthorText = styled.p`
    margin-bottom: 10px;
`

const TitleText = styled.p`
    font-weight: bolder;
`

export default BookCard;