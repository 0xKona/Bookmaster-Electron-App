import { useSelector } from "react-redux";
import { RootState } from "@renderer/store/store";
import SearchPage from "./book-search";
import LibraryHome from "./library";
import ReadBooksHome from "./read-books";
import BadBooks from "./bad-books";

const ScreenRouter = () => {

    const { currentNav } = useSelector((state: RootState) => state.nav);

    switch (currentNav) {
        case "search": return ( <SearchPage /> );
        case "library": return ( <LibraryHome /> );
        case "read": return ( <ReadBooksHome /> );
        case "bad": return ( <BadBooks /> ); 

        default: return ( <SearchPage /> );
    }
}

export default ScreenRouter;