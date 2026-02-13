import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { History, BookOpen } from 'lucide-react';

const Loans = () => {
    const { api } = useAuth();
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const res = await api.get('/loans/my');
                setLoans(res.data);
            } catch (error) {
                console.error("Failed to fetch loans", error);
            } finally {
                setLoading(false);
            }
        };
        fetchLoans();
    }, [api]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
            case 'borrowed': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
            case 'returned': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
            case 'rejected': return 'bg-red-500/20 text-red-300 border-red-500/30';
            default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="w-10 h-10 border-[3px] border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <History className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Loan History</h1>
                    <p className="text-gray-500 text-sm">Track all your borrowing activity</p>
                </div>
            </div>

            {loans.length === 0 ? (
                <div className="glass-card p-12 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/[0.04] flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-gray-600" />
                    </div>
                    <p className="text-gray-500">No loan history yet</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {loans.map(loan => (
                        <div key={loan.id} className="glass-card p-5 hover:bg-white/[0.02] transition-colors">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className={`badge border ${getStatusStyle(loan.status)}`}>
                                            {loan.status}
                                        </span>
                                        <span className="text-gray-500 text-sm">
                                            {new Date(loan.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {loan.Books?.map(book => (
                                            <span key={book.id} className="px-3 py-1 rounded-lg bg-white/[0.04] text-gray-300 text-sm">
                                                {book.title}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="text-right">
                                    {loan.totalPenalty > 0 ? (
                                        <span className="text-red-400 font-bold text-lg">Rp {loan.totalPenalty.toLocaleString()}</span>
                                    ) : (
                                        <span className="text-gray-600 text-sm">No penalty</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Loans;
