import { BookData, BookStatus, bookStatusTypes } from "@renderer/types/book"
import styled from "styled-components";
import BookImage from "../book-image";
import { Button, Checkbox, MenuItem, Rating, Select, SelectChangeEvent, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@renderer/store/store";
import { removeBook, updateBook } from "@renderer/store/slices/library";
import Favorite from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/Favorite';
import React from "react";
import ConfirmButton from "../utils/delete-book-button";
import { IoArrowBackOutline } from "react-icons/io5";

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
        const updated: BookData = getClone();
        updated.favorite = isChecked;
        sendUpdate(updated)
        setBookData(updated)
    };

    const handleRemoveBook = () => {
        dispatch(removeBook(bookData.key as string))
        props.closeDetails()
    }

    const updateReview = (event: React.ChangeEvent<HTMLInputElement>) => {
        const updated: BookData = getClone();
        updated.review = event.target.value;
        sendUpdate(updated)
        setBookData(updated)
    };

    const sendUpdate = (updatedBook: BookData) => {
        dispatch(updateBook(updatedBook))
    }

    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

    return (
        <Container>
            <Button 
                onClick={props.closeDetails} 
                sx={{ 
                    mb: 2, 
                    color: '#FFF2F9', 
                    borderColor: '#FA4EAB',
                    '&:hover': { backgroundColor: '#FA4EAB', color: '#323232' }
                }}
                variant="outlined"
            >
                <IoArrowBackOutline size={15} style={{ marginRight: 10 }}/>return
            </Button>
            <HeroSection>
                <BookImage title={bookData.title} cover_edition={bookData.cover_edition} custom={bookData.custom} size="L" height={600}/>
                <HeroDetails>
                    <TitleWrapper>
                        <TitleText>{bookData.title}</TitleText>
                        <Checkbox 
                            {...label} 
                            icon={<FavoriteBorder />} 
                            checkedIcon={<Favorite />} 
                            checked={bookData.favorite} 
                            onChange={updateFavorite}
                            sx={{
                                color: '#FFF2F9',
                                '&.Mui-checked': {
                                    color: '#FA4EAB',
                                }
                            }}
                        />
                    </TitleWrapper>
                    <AuthorText>{bookData.author_name}</AuthorText>
                    <Rating
                        name="simple-controlled"
                        value={bookData.rated}
                        onChange={updateRating}
                        sx={{
                            color: '#FA4EAB',
                            '& .MuiRating-iconEmpty': {
                                color: '#FFF2F9', // white for unselected stars
                            },
                        }}
                    />
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={bookData.status}
                        onChange={updateStatus}
                        sx={{
                            color: '#FFF2F9',
                            borderColor: '#FA4EAB',
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#FA4EAB',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#FE83C6',
                            },
                            '& .MuiSvgIcon-root': {
                                color: '#FE83C6',
                            }
                        }}
                    >
                        {bookStatusTypes.map((status: BookStatus) => (
                            <MenuItem key={status} value={status}>{status}</MenuItem>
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
                        sx={{
                            input: { color: '#FFF2F9' },
                            textarea: { color: '#FFF2F9' },
                            label: { color: '#FE83C6' },
                            '& label.Mui-focused': { color: '#FA4EAB' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: '#FA4EAB' },
                                '&:hover fieldset': { borderColor: '#FE83C6' },
                                '&.Mui-focused fieldset': { borderColor: '#FA4EAB' },
                            },
                        }}
                    />
                </HeroDetails>
            </HeroSection>
            <SubmitContainer>
                <ConfirmButton
                    style={{ height: '36.5px'}}
                    variant="contained"
                    color="error"
                    title="Remove book?"
                    desc="Remove book from library and lose all data. This action cannot be undone."
                    onConfirm={handleRemoveBook}
                >
                    Remove book from library
                </ConfirmButton>
                <Button 
                    onClick={props.closeDetails} 
                    sx={{ 
                        mb: 2, 
                        color: '#09bc00', 
                        borderColor: '#09bc00',
                        '&:hover': { backgroundColor: '#09bc00', color: '#323232' }
                    }}
                    variant="outlined"
                >Submit and Close</Button>
            </SubmitContainer>
        </Container>
    )
}

const Container = styled.div`
    width: 100%;
    margin-top: 50px;
    padding: 20px;
    /* Removed background to use parent dark color */
`

const SubmitContainer = styled.div`
    margin-top: 50px;
    width: 100%;
    display: flex;
    justify-content: space-between;
`

const TitleWrapper = styled.div`
    display: flex;
`

const HeroSection = styled.div`
    display: flex;
    width: 100%;
    /* flex-wrap: wrap; */
`

const HeroDetails = styled.div`
    margin-left: 20px;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
`

const TitleText = styled.h1`
    font-weight: bolder;
    color: #FFF2F9;
`

const AuthorText = styled.h2`
    color: #FFF2F9;
`

export default LibraryDetails;