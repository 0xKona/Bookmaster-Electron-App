import styled from "styled-components";
import { FetchedBookData } from "../store/slices/search";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@renderer/store/store";
import { addNewBook } from "@renderer/store/slices/library";
import BookImage from "./book-image";

interface Props {
  book: FetchedBookData;
}

const SearchResultCard = ({ book }: Props) => {
  const { title, author_name, cover_edition } = book;
  const { books } = useSelector((state: RootState) => state.library);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToList = async () => {
    if (!title || !author_name) return;
    dispatch(addNewBook(book));
  };

  const inLibrary = books.some((b) => b.key === book.key);

  return (
    <Container>
      <BookImage title={title} cover_edition={cover_edition} size="M" width={200} />
      <TextContainer>
        <Title>{title}</Title>
        <Author>{author_name}</Author>
      </TextContainer>
      <ButtonContainer>
        {inLibrary ? (
          <Button
            variant="contained"
            disabled
            fullWidth
            size="small"
            sx={{
              backgroundColor: '#2e7d32', // MUI's default "success.main"
              color: '#fff',
              opacity: 1, // override default dimmed look
              '&.Mui-disabled': {
                backgroundColor: '#2e7d32',
                color: '#fff',
              }
            }}
          >
            In Library
          </Button>
        ) : (
          <Button variant="outlined" onClick={handleAddToList} size="small">
            Add To List
          </Button>
        )}
      </ButtonContainer>
    </Container>
  );
};

const Container = styled.div`
  width: 200px;
  padding: 5px;
  padding-top: 0;
  border-radius: 10px;
  border: 1px solid #444;
  background-color: #1e1e1e;
  color: #fff;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const TextContainer = styled.div`
  margin-top: 0.75rem;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Title = styled.h3`
  font-size: 1rem;
  margin: 0;
  color: #fff;
`;

const Author = styled.p`
  font-size: 0.85rem;
  margin: 0;
  color: #aaa;
`;

const ButtonContainer = styled.div`
  margin-top: auto;
`;

export default SearchResultCard;