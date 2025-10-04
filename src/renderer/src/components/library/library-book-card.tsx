import React from 'react'
import { BookData } from '@renderer/types/book'
import styled from 'styled-components'
import BookImage from '../book-image'
import { TbRefresh } from 'react-icons/tb'
import { refreshBookImage } from '@renderer/store/slices/library'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@renderer/store/store'

interface Props {
  book: BookData
  openDetails: (book: BookData) => void
}

const BookCard = (props: Props): JSX.Element => {
  const { book } = props
  const dispatch = useDispatch<AppDispatch>()

  const rating = book.rated

  const handleOpenDetails = (): void => {
    console.log('BOOK DETAILS: ', book)
    props.openDetails(book)
  }

  function handleRefresh(e: React.MouseEvent<HTMLDivElement>): void {
    e.stopPropagation() // Prevents opening details when clicking refresh
    dispatch(refreshBookImage(book))
  }

  return (
    <Container onClick={handleOpenDetails}>
      {/* show stars under title when a rating exists and is greater than 0 */}
      {/* ribbon removed per design change */}

      <CoverWrapper>
        <BookImage
          title={book.title}
          cover_edition={book.cover_edition}
          custom={book.custom}
          size="L"
          height={300}
        />
        <RefreshContainer onClick={handleRefresh} role="button" aria-label="refresh cover">
          <TbRefresh size={24} />
        </RefreshContainer>
      </CoverWrapper>
      <TitleText>{book.title}</TitleText>
      {rating !== null && rating > 0 ? (
        <StarsUnderTitle aria-hidden={false} aria-label={`Rating: ${rating} out of 5`}>
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i}>★</Star>
          ))}
        </StarsUnderTitle>
      ) : null}
      <AuthorText>{book.author_name}</AuthorText>
    </Container>
  )
}

const accentPink = '#FA4EAB'

const Container = styled.div`
  position: relative; /* needed for the rating ribbon positioning */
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

/* New wrapper around the cover to scope hover behaviour */
const CoverWrapper = styled.div`
  position: relative;
  width: 100%;
  height: auto;
  display: inline-block;
  overflow: hidden;
  border-radius: 4px;
`

/* Refresh button sits on top of the cover, hidden until cover is hovered */
const RefreshContainer = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  margin: 0;
  background: rgba(0, 0, 0, 0.45); /* semi-transparent background */
  color: #fff;
  padding: 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  cursor: pointer;

  /* initial hidden state */
  opacity: 0;
  transform: scale(0.9);
  transition:
    opacity 150ms ease,
    transform 150ms ease,
    background 150ms ease;

  /* slightly stronger hover for the button itself */
  &:hover {
    background: rgba(0, 0, 0, 0.6);
  }

  /* show when the parent cover is hovered */
  ${CoverWrapper}:hover & {
    opacity: 1;
    transform: scale(1);
  }
`

const StarsUnderTitle = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 6px;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
`

const Star = styled.span`
  color: ${accentPink};
  font-size: 14px;
  line-height: 1;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.15);
`

const AuthorText = styled.p`
  margin-bottom: 10px;
`

const TitleText = styled.p`
  font-weight: bolder;
`

export default BookCard
