import React, { useEffect, useState } from 'react';
import { getBiodataList, deleteBiodata } from '../api';
import { Trash2, ExternalLink, Calendar, User, PlusCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
    const [biodataList, setBiodataList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchList = async () => {
        try {
            setLoading(true);
            const { data } = await getBiodataList();
            setBiodataList(data);
            setError(null);
        } catch (err) {
            setError('Could not connect to server. Showing cached data.');
            const saved = JSON.parse(localStorage.getItem('shaadi_biodata_list') || '[]');
            setBiodataList(saved);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const user = localStorage.getItem('shaadi_user');
        if (!user) navigate('/login');
        else fetchList();
    }, [navigate]);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this BioData?')) return;
        try {
            await deleteBiodata(id);
            setBiodataList(prev => prev.filter(item => item._id !== id));
        } catch {
            const filtered = biodataList.filter(item => (item._id || item.id) !== id);
            setBiodataList(filtered);
            localStorage.setItem('shaadi_biodata_list', JSON.stringify(filtered));
        }
    };

    if (loading) return (
        <div className="pt-14 flex items-center justify-center min-h-screen">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="pt-14 min-h-screen bg-background">
            <div className="max-w-5xl mx-auto px-4 py-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">My BioData</h1>
                        <p className="text-sm text-gray-500 mt-0.5">Manage your saved biodata profiles.</p>
                    </div>
                    <Link to="/templates" className="btn-primary">
                        <PlusCircle className="w-4 h-4" /> New BioData
                    </Link>
                </div>

                {error && (
                    <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6">
                        ⚠️ {error}
                    </div>
                )}

                {biodataList.length === 0 ? (
                    <div className="card text-center py-16 border-dashed border-2">
                        <User className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                        <h3 className="font-semibold text-gray-500 mb-2">No BioData Yet</h3>
                        <p className="text-sm text-gray-400 mb-6">Create your first professional biodata.</p>
                        <Link to="/templates" className="btn-primary">Get Started</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {biodataList.map((item) => (
                            <div key={item._id || item.id} className="card flex flex-col justify-between gap-4">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                                            {item.template || 'Classic'}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-gray-900">{item.personal?.fullName || 'Untitled'}</h3>
                                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="flex gap-2 pt-3 border-t border-gray-100">
                                    <button
                                        onClick={() => navigate('/preview', { state: { editData: item } })}
                                        className="flex-1 btn-outline justify-center text-xs py-2"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" /> View
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item._id || item.id)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
