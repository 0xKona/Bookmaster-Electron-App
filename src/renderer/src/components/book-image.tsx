import styled from "styled-components";

interface Props {
    title: string
    cover_edition: string;
    size: 'S' | 'M' | 'L';
    width?: number;
    height?: number;
}

const BookImage = (props: Props) => {

    const { title, cover_edition, size} = props

    const coverUrl = cover_edition
    ? `https://covers.openlibrary.org/b/olid/${cover_edition}-${size}.jpg`
    : 'https://placehold.co/128x192?text=No+Cover';

    return (
        <CoverImage src={coverUrl} alt={`Cover of ${title}`} width={props.width} height={props.height}/>
    )
}

const CoverImage = styled.img<{ height: number | undefined, width: number | undefined}>`
    width: ${props => props.width}px ;
    height: ${props => props.height}px;
    aspect-ratio: 2/3;
    object-fit: cover;
    border-radius: 4px;
    background-color: #333;
`;

export default BookImage;