import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Your Laravel API URL
const API_URL = 'http://localhost:8000/api/books';

const BookManager = () => {
    // --- 1. State Management ---
    const emptyForm =
        { title: '', author: '', published_year: '', genre: '' };
    const [books, setBooks] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    // ID of the book being edited (null = adding a new book)
    const [editingBookId, setEditingBookId] = useState(null);
    // NEW: the search box and the search results
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    // --- 2. Helper: send the login token (from Lab 5)
    const getAuthHeaders = () => {
        const token = localStorage.getItem('auth_token');
        return {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        };
    };

    // --- 3. Fetch Books on Load (Read) ---
    useEffect(() => {
        axios.get(API_URL, getAuthHeaders())
            .then(response => setBooks(response.data))
            .catch(error => console.error("Error fetching books:",
                                          error));
    }, []);

    // --- 4. Handle Form Input Changes ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // --- 5. Handle Form Submission (Create/Update) ---
    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingBookId
            ? `${API_URL}/${editingBookId}`
            : API_URL;
        const method = editingBookId ? 'put' : 'post';

        axios[method](url, formData, getAuthHeaders())
            .then(response => {
                if (editingBookId) {
                    // If updating, swap in the updated book
                    setBooks(books.map(book =>
                        book.id === editingBookId
                            ? response.data
                            : book));
                } else {
                    // If creating, add the new book to the list
                    setBooks([...books, response.data]);
                }
                resetForm();
            })
            .catch(error => console.error("Error saving book:",
                                          error));
    };

    // --- 6. Handle Delete Button Click (Delete) ---
    const handleDelete = (id) => {
        axios.delete(`${API_URL}/${id}`, getAuthHeaders())
            .then(() => {
                // Remove the deleted book from the list
                setBooks(books.filter(book => book.id !== id));
            })
            .catch(error => console.error("Error deleting book:",
                                          error));
    };

    // --- 7. Handle Edit Button Click ---
    const handleEdit = (book) => {
        setEditingBookId(book.id);
        setFormData({
            title: book.title,
            author: book.author,
            published_year: book.published_year,
            genre: book.genre
        });
    };

    // --- 8. Helper to Reset the Form ---
    const resetForm = () => {
        setFormData(emptyForm);
        setEditingBookId(null);
    };

    // --- 9. NEW: Search Google Books through our Laravel API
    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;
        try {
            const response = await axios.get(`${API_URL}/search`, {
                ...getAuthHeaders(),
                // axios adds ?query=... and encodes the search term
                params: { query: searchTerm }
            });
            setSearchResults(response.data);
        } catch (error) {
            console.error("Error searching books:", error);
        }
    };

    // --- 10. NEW: Copy a search result into the "Add" form
    const handleSelectBook = (book) => {
        // Always ADD the selected book as a new book
        setEditingBookId(null);
        // Google may have no year ('N/A'); the form needs a number
        const year = book.published_year === 'N/A'
            ? ''
            : book.published_year;
        setFormData({
            title: book.title,
            author: book.author,
            published_year: year,
            genre: book.genre
        });
        setSearchResults([]);
        setSearchTerm('');
    };

    // --- 11. JSX to Render the UI ---
    return (
        <div>
            {/* --- NEW: Search Form --- */}
            <h2>Search for a Book</h2>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Google Books..."
                />
                <button type="submit">Search</button>
            </form>

            {/* --- NEW: Search Results List --- */}
            {searchResults.length > 0 && <h3>Search Results</h3>}
            <ul>
                {searchResults.map((book, index) => (
                    <li key={index}>
                        {book.title} by {book.author}
                        <button
                            onClick={() => handleSelectBook(book)}>
                            Select
                        </button>
                    </li>
                ))}
            </ul>

            {/* --- Add/Edit Form (from Lab 4) --- */}
            <h2>
                {editingBookId ? 'Edit Book' : 'Add a New Book'}
            </h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title"
                    value={formData.title} onChange={handleChange}
                    placeholder="Title" required />
                <input type="text" name="author"
                    value={formData.author} onChange={handleChange}
                    placeholder="Author" required />
                <input type="number" name="published_year"
                    value={formData.published_year}
                    onChange={handleChange}
                    placeholder="Year Published" required />
                <input type="text" name="genre"
                    value={formData.genre} onChange={handleChange}
                    placeholder="Genre" required />
                <button type="submit">
                    {editingBookId ? 'Update Book' : 'Add Book'}
                </button>
                {editingBookId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            {/* --- Book List (from Lab 4) --- */}
            <h2>Book List</h2>
            <ul>
                {books.map(book => (
                    <li key={book.id}>
                        {book.title} by {book.author}
                        {' '}({book.published_year})
                        <div>
                            <button
                                onClick={() => handleEdit(book)}>
                                Edit
                            </button>
                            <button onClick={() =>
                                handleDelete(book.id)}>
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BookManager;
