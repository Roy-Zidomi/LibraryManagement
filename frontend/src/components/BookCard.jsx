import React from 'react';
import { PlusCircle, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const BookCard = ({ book, onAddToCart }) => {
    const { user, api } = useAuth();

    const handleAddToCart = async () => {
        try {
            await api.post('/loans/cart', { bookId: book.id });
            toast.success('Added to cart');
            if (onAddToCart) onAddToCart();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add to cart');
        }
    };

    return (
        <div className="group glass-card overflow-hidden hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 animate-slide-up">
            {/* Book Cover */}
            <div className="relative h-56 bg-gradient-to-br from-slate-700 to-slate-800 overflow-hidden">
                {book.image ? (
                    <img
                        src={book.image}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                            <BookOpen className="w-8 h-8 text-indigo-400" />
                        </div>
                        <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">No Cover</span>
                    </div>
                )}
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Stock badge overlay */}
                <div className="absolute top-3 right-3">
                    <span className={`badge backdrop-blur-md ${book.stock > 0
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}>
                        {book.stock > 0 ? `${book.stock} available` : 'Out of Stock'}
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-1 truncate group-hover:text-indigo-300 transition-colors" title={book.title}>
                    {book.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{book.author}</p>

                {user && user.role === 'user' && book.stock > 0 && (
                    <button
                        onClick={handleAddToCart}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/20 hover:text-indigo-300 transition-all duration-300"
                    >
                        <PlusCircle size={16} />
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
};

export default BookCard;
