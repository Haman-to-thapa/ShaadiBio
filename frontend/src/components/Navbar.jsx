import { Link, useNavigate } from 'react-router-dom';
import { Heart, User, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const savedUser = localStorage.getItem('shaadi_user');
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    const logout = () => {
        localStorage.removeItem('shaadi_user');
        localStorage.removeItem('shaadi_token');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="fixed w-full z-50 bg-white border-b border-gray-200">
            <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-primary fill-primary" />
                    <span className="font-semibold text-gray-900">ShaadiBio</span>
                </Link>

                <div className="hidden md:flex items-center gap-6 text-sm">
                    <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
                    <Link to="/templates" className="text-gray-600 hover:text-gray-900 transition-colors">Templates</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-1">
                                <User className="w-4 h-4" /> Dashboard
                            </Link>
                            <button onClick={logout} className="text-gray-500 hover:text-gray-900 transition-colors">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Login</Link>
                    )}
                    <Link to="/create" className="btn-primary">Create BioData</Link>
                </div>

                <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-3 text-sm">
                    <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 py-1">Home</Link>
                    <Link to="/templates" onClick={() => setIsOpen(false)} className="text-gray-700 py-1">Templates</Link>
                    <Link to="/create" onClick={() => setIsOpen(false)} className="btn-primary w-fit">Create BioData</Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-gray-700 py-1">Dashboard</Link>
                            <button onClick={logout} className="text-left text-gray-500 py-1">Logout</button>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-700 py-1">Login</Link>
                    )}
                </div>
            )}
        </nav>
    );
}
