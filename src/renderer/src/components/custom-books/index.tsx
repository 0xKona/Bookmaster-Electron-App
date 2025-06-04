import { TextField, Box, Typography, Button } from "@mui/material";
import { closeAddCustomBook, submitNewCustomBook } from "@renderer/store/slices/custom-book";
import { AppDispatch } from "@renderer/store/store";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { BookData } from "@renderer/types/book";

const AddCustomBook = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleClose = () => {
    dispatch(closeAddCustomBook());
  };

  const handleSubmitCustomBook = () => {
    const book: BookData = {
        key: undefined,
        title,
        author_name: author,
        cover_edition: imageUrl,
        status: "UNREAD",
        favorite: false,
        rated: null,
        review: "",
        custom: true
    }
    if (title !== "" && author !== "") {
        dispatch(submitNewCustomBook(book))
    }
  }

  return (
    <Box p={2}>
      <Button onClick={handleClose} variant="outlined">Back</Button>
      <Typography variant="h6" mt={2}>Add Custom Book</Typography>

      <Box mt={2} display="flex" flexDirection="column" gap={2}>
        <TextField 
          label="Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          fullWidth 
          sx={{
            input: { color: 'white' },
            label: { color: 'white' },
            '& .MuiOutlinedInput-root': {
                '& fieldset': {
                    borderColor: 'white',
                },
                '&:hover fieldset': {
                    borderColor: 'white',
                },
                '&.Mui-focused fieldset': {
                    borderColor: 'white',
                },
            },
            '& label.Mui-focused': {
                color: 'white',
            }
        }}
        />
        <TextField 
          label="Author" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)} 
          fullWidth 
          sx={{
            input: { color: 'white' },
            label: { color: 'white' },
            '& .MuiOutlinedInput-root': {
                '& fieldset': {
                    borderColor: 'white',
                },
                '&:hover fieldset': {
                    borderColor: 'white',
                },
                '&.Mui-focused fieldset': {
                    borderColor: 'white',
                },
            },
            '& label.Mui-focused': {
                color: 'white',
            }
        }}
        />
        <TextField 
          label="Image URL" 
          value={imageUrl} 
          onChange={(e) => setImageUrl(e.target.value)} 
          fullWidth 
          sx={{
            input: { color: 'white' },
            label: { color: 'white' },
            '& .MuiOutlinedInput-root': {
                '& fieldset': {
                    borderColor: 'white',
                },
                '&:hover fieldset': {
                    borderColor: 'white',
                },
                '&.Mui-focused fieldset': {
                    borderColor: 'white',
                },
            },
            '& label.Mui-focused': {
                color: 'white',
            }
        }}
        />
        <Button onClick={handleSubmitCustomBook}>
            Submit
        </Button>
      </Box>
    </Box>
  );
};

export default AddCustomBook;