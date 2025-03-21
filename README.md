# bookmaster

An Electron application with React and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## Project Setup

### Install

```bash
$ npm install
```

### Development

```bash
$ npm run dev
```

### Build

```bash
# For windows
$ npm run build:win

# For macOS
$ npm run build:mac

# For Linux
$ npm run build:linux
```

## Database Usage

- Queries and database setup are in [this](src/main/database.ts) file.
- IPC handlers need to be setup [here](src/main/index.ts) within the `app.whenReady` function
- Expose IPC to the Renderer via [preload.ts](src/preload/index.ts) in the api object
- Usage example: 
    ```javascript
    import React, { useEffect, useState } from 'react';

    const BookExplorer: React.FC = () => {
    const [books, setBooks] = useState<{ id: number; title: string; author: string }[]>([]);
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {
        const data = await window.api.getBooks();
        setBooks(data);
    };

    const handleAddBook = async () => {
        if (!title || !author) return;
        await window.api.addBook(title, author);
        setTitle('');
        setAuthor('');
        loadBooks();
    };

    return (
        <div>
        <h1>Book Explorer</h1>
        <div>
            <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            />
            <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            />
            <button onClick={handleAddBook}>Add Book</button>
        </div>

        <ul>
            {books.map(book => (
            <li key={book.id}>{book.title} by {book.author}</li>
            ))}
        </ul>
        </div>
    );
    };

    export default BookExplorer;
```

