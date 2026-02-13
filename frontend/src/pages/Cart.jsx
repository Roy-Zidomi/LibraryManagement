import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Trash2, CheckCircle, ShoppingCart, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const { api } = useAuth();
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const res = await api.get('/loans/cart');
            setCart(res.data);
        } catch (error) {
            console.error("Failed to fetch cart", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCart(); }, []);

    const handleRemove = async (bookId) => {
        try {
            await api.delete(`/loans/cart/${bookId}`);
            toast.success('Removed from cart');
            fetchCart();
        } catch (error) {
            toast.error('Failed to remove item');
        }
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            await api.post('/loans/submit', {});
            toast.success('Loan submitted successfully!');
            navigate('/loans');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit loan');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-[3px] border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
            </div>
        );
    }

    if (!cart || !cart.Books || cart.Books.length === 0) {
        return (
            <div className="max-w-lg mx-auto animate-fade-in">
                <div className="glass-card p-12 text-center">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/[0.04] flex items-center justify-center">
                        <ShoppingCart className="w-10 h-10 text-gray-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Cart is empty</h2>
                    <p className="text-gray-500 mb-8">Browse the catalog and add books you'd like to borrow.</p>
                    <button onClick={() => navigate('/dashboard')} className="btn-primary">
                        Browse Books
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/dashboard')} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-white">Borrowing Cart</h1>
                    <p className="text-gray-500 text-sm">{cart.Books.length} item(s) ready to submit</p>
                </div>
            </div>

            {/* Cart Items */}
            <div className="glass-card overflow-hidden">
                <div className="divide-y divide-white/[0.06]">
                    {cart.Books.map(book => (
                        <div key={book.id} className="flex items-center gap-4 p-5 hover:bg-white/[0.02] transition-colors">
                            {/* Book cover mini */}
                            <div className="w-12 h-16 rounded-lg bg-slate-700 overflow-hidden flex-shrink-0">
                                {book.image ? (
                                    <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs font-bold">
                                        {book.title[0]}
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-white font-medium truncate">{book.title}</h4>
                                <p className="text-gray-500 text-sm">{book.author}</p>
                            </div>
                            <button
                                onClick={() => handleRemove(book.id)}
                                className="p-2 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                title="Remove"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="p-5 bg-white/[0.02] border-t border-white/[0.06] flex justify-between items-center">
                    <span className="text-gray-400 text-sm">
                        Total: <span className="text-white font-semibold">{cart.Books.length} books</span>
                    </span>
                    <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="btn-success flex items-center gap-2 font-semibold disabled:opacity-50"
                    >
                        {submitting ? (
                            <div className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-300 rounded-full animate-spin" />
                        ) : (
                            <CheckCircle size={16} />
                        )}
                        Submit Loan Request
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
