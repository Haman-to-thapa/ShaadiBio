import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 py-6">
            <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-primary fill-primary" />
                    <span className="font-medium text-gray-700">ShaadiBio</span>
                </div>
                <div className="flex items-center gap-5">
                    <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
                    <Link to="/templates" className="hover:text-gray-900 transition-colors">Templates</Link>
                    <Link to="/create" className="hover:text-gray-900 transition-colors">Create</Link>
                </div>
                <p>© {new Date().getFullYear()} ShaadiBio</p>
            </div>
        </footer>
    );
}
