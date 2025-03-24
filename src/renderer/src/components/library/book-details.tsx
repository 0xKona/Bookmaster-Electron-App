import { BookData } from "@renderer/types/book"

interface Props {
    closeDetails: () => void
    bookData: BookData;
}

const LibraryDetails = (props: Props) => {

    const { title, author_name } = props.bookData

    return (
        <div>
            <p>details page</p>
            <p>{title}</p>
            <p>{author_name}</p>
            <button onClick={props.closeDetails}>return</button>
        </div>
    )
}

export default LibraryDetails