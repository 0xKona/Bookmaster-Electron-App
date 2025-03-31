import { useSelector } from "react-redux";
import { RootState } from "@renderer/store/store";
import SearchPage from "./book-search";
import BookView from "@renderer/components/main-book-view";

const ScreenRouter = () => {

    const { currentNav } = useSelector((state: RootState) => state.nav);
    const { books } = useSelector((state: RootState) => state.library);

    switch (currentNav) {
        case "search": return ( <SearchPage /> );
        case "library": return ( <BookView books={books}/> );
        case "read": return (<BookView books={books} filter="READ"/> );
        case "bad": return ( <BookView books={books} filter="BAD"/> ); 
        case "favorites": return ( <BookView books={books} filter="FAVORITES"/> ); 

        default: return ( <SearchPage /> );
    }
}

export default ScreenRouter;