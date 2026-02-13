import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Plus, Image, BookOpen, User, Hash, Layers } from 'lucide-react';

const AddBookForm = ({ onBookAdded }) => {
    const { api } = useAuth();
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        stock: 5,
        categoryId: 1,
        image: ''
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/books', formData);
            toast.success('Book created successfully');
            setFormData({ title: '', author: '', stock: 5, categoryId: 1, image: '' });
            if (onBookAdded) onBookAdded();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create book');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <Plus className="w-4 h-4 text-indigo-400" />
                </div>
                Add New Book
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Title</label>
                    <div className="relative">
                        <BookOpen className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                        <input type="text" name="title" value={formData.title} onChange={handleChange}
                            className="input-field pl-10" placeholder="Book title" required />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Author</label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                        <input type="text" name="author" value={formData.author} onChange={handleChange}
                            className="input-field pl-10" placeholder="Author name" required />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1.5">Cover Image URL</label>
                    <div className="relative">
                        <Image className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                        <input type="url" name="image" value={formData.image} onChange={handleChange}
                            className="input-field pl-10" placeholder="https://..." />
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-400 mb-1.5">Stock</label>
                        <div className="relative">
                            <Hash className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                            <input type="number" name="stock" value={formData.stock} onChange={handleChange}
                                className="input-field pl-10" min="1" required />
                        </div>
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-400 mb-1.5">Category</label>
                        <div className="relative">
                            <Layers className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                            <select name="categoryId" value={formData.categoryId} onChange={handleChange}
                                className="input-field pl-10 appearance-none">
                                <option value="1">Fiction</option>
                                <option value="2">Non-Fiction</option>
                                <option value="3">Science</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="md:col-span-2">
                    <button type="submit" disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                        {submitting ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Plus size={16} /> Create Book
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddBookForm;
