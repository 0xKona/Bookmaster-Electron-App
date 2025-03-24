import styled from "styled-components";
import { FetchedBookData } from "../store/slices/search";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@renderer/store/store";
import { addNewBook } from "@renderer/store/slices/library";

interface Props {
  book: FetchedBookData;
}

const SearchResultCard = ({ book }: Props) => {
  const { title, author_name, cover_edition } = book;

  const { books } = useSelector((state: RootState) => state.library);

  const dispatch = useDispatch<AppDispatch>();

  const handleAddToList = async() => {
    if (!title || !author_name) return;
    dispatch(addNewBook(book));
  };

  const coverUrl = cover_edition
    ? `https://covers.openlibrary.org/b/olid/${cover_edition}-M.jpg`
    : 'https://placehold.co/128x192?text=No+Cover';

    const inLibrary = books.some((b) => b.key === book.key);

  return (
    <Container>
      <ContentWrapper>
        <CoverImage src={coverUrl} alt={`Cover of ${title}`} />
        <TextContainer>
          <Title>{title}</Title>
          <Author>{author_name}</Author>
        </TextContainer>
      </ContentWrapper>
      <ButtonContainer>
        { inLibrary ? (
            <Button variant="contained" disabled color="success">In Library</Button>
          ) : (
            <Button variant="outlined" onClick={handleAddToList}>
              Add To List
            </Button>
          )
        }
      </ButtonContainer>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  max-width: 800px;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #444;
  background-color: #1e1e1e;
  color: #fff;

  display: flex;
  justify-content: space-between; /* Push left content and button apart */
  align-items: center;
  gap: 1rem;
  margin: 5px 0;

  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
    border-color: #1e88e5;
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1; /* Take up remaining space */
`;

const ButtonContainer = styled.div`
  flex-shrink: 0; /* Prevent it from shrinking */
`;

const CoverImage = styled.img`
  width: 80px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  background-color: #333;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  margin: 0;
  color: #fff;
`;

const Author = styled.p`
  font-size: 0.95rem;
  margin: 0;
  color: #aaa;
`;

export default SearchResultCard;