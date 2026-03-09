import { useNavigate } from 'react-router-dom';
import { Smartphone, Heart, ShieldCheck } from 'lucide-react';

const features = [
    { icon: <Smartphone className="w-5 h-5" />, title: 'Mobile Friendly', desc: 'View and download on any device.' },
    { icon: <Heart className="w-5 h-5" />, title: 'Premium Templates', desc: 'Professionally designed biodata formats.' },
    { icon: <ShieldCheck className="w-5 h-5" />, title: 'Secure & Private', desc: 'Your data stays private. Delete anytime.' },
];

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="pt-14">
            {/* Hero */}
            <section className="max-w-5xl mx-auto px-4 py-20 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    Create Your Marriage Biodata
                </h1>
                <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
                    Choose a template, fill in your details, and download a professional biodata in minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button onClick={() => navigate('/templates')} className="btn-primary px-8 py-3 text-base">
                        Get Started
                    </button>
                    <button onClick={() => navigate('/templates')} className="btn-outline px-8 py-3 text-base">
                        View Templates
                    </button>
                </div>
            </section>

            {/* Features */}
            <section className="bg-white border-t border-gray-200">
                <div className="max-w-5xl mx-auto px-4 py-16">
                    <h2 className="text-xl font-semibold text-gray-900 mb-10 text-center">Why ShaadiBio?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((item, idx) => (
                            <div key={idx} className="card flex flex-col gap-3">
                                <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                    {item.icon}
                                </div>
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
