import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, LogOut, ShoppingCart, LayoutDashboard, History, Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const navLink = (to, label, icon) => (
        <Link
            to={to}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
                ${isActive(to)
                    ? 'bg-indigo-500/20 text-indigo-300'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
                }`}
        >
            {icon}
            {label}
        </Link>
    );

    return (
        <nav className="sticky top-0 z-50 glass-card border-t-0 border-x-0 rounded-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                            LibrarySys
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {user ? (
                            <>
                                {navLink('/dashboard', 'Dashboard', <LayoutDashboard size={16} />)}
                                {user.role === 'user' && (
                                    <>
                                        {navLink('/cart', 'Cart', <ShoppingCart size={16} />)}
                                        {navLink('/loans', 'My Loans', <History size={16} />)}
                                    </>
                                )}
                                {user.role === 'admin' && (
                                    navLink('/admin', 'Admin Panel', <Shield size={16} />)
                                )}
                                <div className="w-px h-6 bg-white/10 mx-2" />
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white uppercase">
                                        {user.username?.[0] || 'U'}
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
                                    >
                                        <LogOut size={16} />
                                        <span className="hidden lg:inline">Logout</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                                    Sign in
                                </Link>
                                <Link to="/register" className="btn-primary text-sm !py-2 !px-5">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-gray-400 hover:text-white"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-white/[0.06] px-4 py-4 space-y-1 animate-slide-up">
                    {user ? (
                        <>
                            {navLink('/dashboard', 'Dashboard', <LayoutDashboard size={16} />)}
                            {user.role === 'user' && (
                                <>
                                    {navLink('/cart', 'Cart', <ShoppingCart size={16} />)}
                                    {navLink('/loans', 'My Loans', <History size={16} />)}
                                </>
                            )}
                            {user.role === 'admin' && navLink('/admin', 'Admin Panel', <Shield size={16} />)}
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-gray-300 hover:text-white rounded-xl">Sign in</Link>
                            <Link to="/register" onClick={() => setMobileOpen(false)} className="block btn-primary text-center text-sm !py-2">Get Started</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
