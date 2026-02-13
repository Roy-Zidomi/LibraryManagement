import React from 'react';
import { useAuth } from '../context/AuthContext';
import BookCatalog from '../components/BookCatalog';
import { Link } from 'react-router-dom';
import { ShoppingCart, History, BookOpen, Sparkles } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* Hero Header */}
            <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                        <span className="text-indigo-400 text-sm font-medium">Welcome back</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                        Hello, {user?.username}!
                    </h1>
                    <p className="text-gray-400">
                        Logged in as <span className="badge bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">{user?.role}</span>
                    </p>
                </div>

                {/* Quick Actions */}
                {user?.role === 'user' && (
                    <div className="flex gap-3 mt-6 relative">
                        <Link to="/cart" className="btn-primary flex items-center gap-2 text-sm">
                            <ShoppingCart size={16} />
                            View Cart
                        </Link>
                        <Link to="/loans" className="btn-secondary flex items-center gap-2 text-sm">
                            <History size={16} />
                            Loan History
                        </Link>
                    </div>
                )}
            </div>

            {/* Book Catalog */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Book Catalog</h2>
                        <p className="text-gray-500 text-sm">Browse and borrow from our collection</p>
                    </div>
                </div>
                <BookCatalog />
            </div>
        </div>
    );
};

export default Dashboard;
