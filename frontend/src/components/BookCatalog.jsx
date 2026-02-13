import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import BookCard from './BookCard';
import { Search, BookOpen } from 'lucide-react';

const BookCatalog = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { api } = useAuth();

    const fetchBooks = async () => {
        try {
            const res = await api.get(`/books?title=${searchTerm}`);
            setBooks(res.data);
        } catch (error) {
            console.error("Failed to fetch books", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchBooks();
        }, 400);
        return () => clearTimeout(timeout);
    }, [searchTerm]);

    return (
        <div>
            {/* Search */}
            <div className="mb-8 relative">
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search by title or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-12 !py-3.5 text-base"
                />
            </div>

            {/* Results */}
            {loading ? (
                <div className="flex flex-col items-center gap-4 py-16">
                    <div className="w-10 h-10 border-[3px] border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <p className="text-gray-500 text-sm">Loading books...</p>
                </div>
            ) : books.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {books.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center gap-4 py-16">
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-gray-600" />
                    </div>
                    <p className="text-gray-500">No books found</p>
                </div>
            )}
        </div>
    );
};

export default BookCatalog;
