import styled from 'styled-components'

interface Props {
  title: string
  cover_edition: string
  size: 'S' | 'M' | 'L'
  width?: number
  height?: number
  custom?: boolean
}

const BookImage = (props: Props): JSX.Element => {
  const { title, cover_edition, size, custom } = props

  const coverUrl = custom
    ? cover_edition
    : cover_edition
      ? `https://covers.openlibrary.org/b/olid/${cover_edition}-${size}.jpg`
      : 'https://placehold.co/128x192?text=No+Cover'
  // console.log(`Book: ${title}, COVER URL: ${coverUrl}, custom: ${custom}`)
  return (
    <CoverImage
      src={coverUrl}
      alt={`Cover of ${title}`}
      width={props.width}
      height={props.height}
    />
  )
}

const CoverImage = styled.img<{ height: number | undefined; width: number | undefined }>`
  width: ${(props): number | undefined => props.width}px;
  height: ${(props): number | undefined => props.height}px;
  aspect-ratio: 2/3;
  object-fit: cover;
  border-radius: 4px;
  background-color: #333;
`

export default BookImage
