import { BookData, BookStatus, bookStatusTypes } from "@renderer/types/book"
import styled from "styled-components";
import BookImage from "../book-image";
import { Checkbox, MenuItem, Rating, Select, SelectChangeEvent, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@renderer/store/store";
import { removeBook, updateBook } from "@renderer/store/slices/library";
import Favorite from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/Favorite';
import React from "react";
import ConfirmButton from "../utils/delete-book-button";

interface Props {
    closeDetails: () => void
    bookData: BookData;
}

const LibraryDetails = (props: Props) => {

    const [bookData, setBookData] = React.useState<BookData>(props.bookData);

    const dispatch = useDispatch<AppDispatch>();

    const getClone = () => ({...bookData})

    const updateRating = (_, newValue) => {
        const updated: BookData = getClone()
        updated.rated = newValue;
        sendUpdate(updated);
        setBookData(updated);
    };

    const updateStatus = (event: SelectChangeEvent) => {
        const updated: BookData = getClone();
        updated.status = event.target.value as BookStatus
        sendUpdate(updated)
        setBookData(updated)
    }

    const updateFavorite = (event: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = event.target.checked;
        console.log("Is Checked: ", isChecked)
        const updated: BookData = getClone();
        updated.favorite = isChecked;
        sendUpdate(updated)
        setBookData(updated)
    };

    const handleRemoveBook = () => {
        dispatch(removeBook(bookData.key))
        props.closeDetails()
    }

    const updateReview = (event: React.ChangeEvent<HTMLInputElement>) => {
        // console.log(event.target.value);
        // TODO - Refactor and optimize, this is hella bad
        const updated: BookData = getClone();
        updated.review = event.target.value;
        sendUpdate(updated)
        setBookData(updated)
    };

    const sendUpdate = (updatedBook: BookData) => {
        dispatch(updateBook(updatedBook))
    }

    // For favorite checkbox
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

    return (
        <Container>
            <button onClick={props.closeDetails}>return</button>
            <HeroSection>
                <BookImage title={bookData.title} cover_edition={bookData.cover_edition} size="L" height={600}/>
                <HeroDetails>
                    <TitleText>{bookData.title}</TitleText>
                    <Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} checked={bookData.favorite} onChange={updateFavorite}/>
                    <AuthorText>{bookData.author_name}</AuthorText>
                    <Rating
                        name="simple-controlled"
                        value={bookData.rated}
                        onChange={updateRating}
                    />
                    {/* TODO : Refactor into reusable component */}
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={bookData.status}
                        label="Status"
                        onChange={updateStatus}
                    >
                        {bookStatusTypes.map((status: BookStatus) => (
                            <MenuItem value={status}>{status}</MenuItem>
                        ))}
                    </Select>
                    <TextField 
                        label="Review / Notes"
                        placeholder="Write review or notes here"
                        value={bookData.review}
                        fullWidth
                        multiline
                        minRows={10}
                        onChange={updateReview}
                    />
                </HeroDetails>
            </HeroSection>
            <ConfirmButton
                variant="contained"
                color="error"
                title="Remove book?"
                desc="Remove book from library and lose all data. This action cannot be undone."
                onConfirm={handleRemoveBook}
            >
                Remove book from library
            </ConfirmButton>
        </Container>
    )
}

const Container = styled.div`
    width: 100%;
    margin-top: 50px;
    padding: 20px;
    background-color: #aaa59d;
`

const HeroSection = styled.div`
    display: flex;
    width: 100%;
`

const HeroDetails = styled.div`
    margin-left: 20px;
    width: 100%;
`

const TitleText = styled.h1`
    font-weight: bolder;
`
const AuthorText = styled.h2``

export default LibraryDetails