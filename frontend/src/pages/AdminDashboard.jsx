import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Check, X, Clock, Shield, BookOpen } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AddBookForm from '../components/AddBookForm';

const AdminDashboard = () => {
    const { api } = useAuth();
    const [pendingLoans, setPendingLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingLoans = async () => {
        try {
            const res = await api.get('/admin/loans');
            setPendingLoans(res.data);
        } catch (error) {
            console.error("Failed to fetch pending loans", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchPendingLoans(); }, [api]);

    const handleApprove = async (id) => {
        try {
            await api.put(`/admin/loans/${id}/approve`);
            toast.success('Loan approved');
            fetchPendingLoans();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to approve');
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm('Are you sure you want to reject this loan?')) return;
        try {
            await api.put(`/admin/loans/${id}/reject`);
            toast.success('Loan rejected');
            fetchPendingLoans();
        } catch (error) {
            toast.error('Failed to reject');
        }
    };

    const handleReturn = async (id) => {
        try {
            const res = await api.put(`/admin/loans/${id}/return`);
            toast.success(`Returned. Penalty: ${res.data.penalty}`);
            fetchPendingLoans();
        } catch (error) {
            toast.error('Failed to return');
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
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                        <p className="text-gray-500 text-sm">Manage books and loan requests</p>
                    </div>
                </div>
            </div>

            {/* Add Book */}
            <AddBookForm />

            {/* Pending Approvals */}
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-amber-400" />
                    </div>
                    <h2 className="text-lg font-bold text-white">Pending Approvals</h2>
                    {pendingLoans.length > 0 && (
                        <span className="badge bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {pendingLoans.length}
                        </span>
                    )}
                </div>

                {pendingLoans.length === 0 ? (
                    <div className="glass-card p-8 text-center">
                        <p className="text-gray-500">No pending requests 🎉</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {pendingLoans.map(loan => (
                            <div key={loan.id} className="glass-card p-5 hover:bg-white/[0.02] transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white uppercase">
                                                {loan.User?.username?.[0] || '?'}
                                            </div>
                                            <div>
                                                <span className="text-white font-medium">{loan.User?.username}</span>
                                                <span className="text-gray-600 text-sm ml-2">{loan.User?.email}</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-500 text-xs mb-3">
                                            Requested {new Date(loan.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {loan.Books?.map(book => (
                                                <span key={book.id} className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] text-gray-300 text-sm">
                                                    <BookOpen size={12} />
                                                    {book.title}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <button onClick={() => handleApprove(loan.id)} className="btn-success flex items-center gap-1.5 text-sm" title="Approve">
                                            <Check size={16} /> Approve
                                        </button>
                                        <button onClick={() => handleReject(loan.id)} className="btn-danger flex items-center gap-1.5 text-sm" title="Reject">
                                            <X size={16} /> Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
