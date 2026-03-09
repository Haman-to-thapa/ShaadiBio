import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { CheckCircle, ArrowRight } from 'lucide-react';

const templates = [
    {
        id: 'classic',
        name: 'Royal Classic',
        description: 'Traditional design with red and gold accents.',
        preview: 'https://placehold.co/600x800/800000/F5E6CC?text=Royal+Classic',
    },
    {
        id: 'modern',
        name: 'Modern Minimalist',
        description: 'Clean, typography-focused layout with a professional side profile.',
        preview: 'https://placehold.co/600x800/2D3748/white?text=Modern+Minimal',
    },
];

export default function Templates() {
    const { setTemplate, formData } = useFormContext();
    const navigate = useNavigate();

    return (
        <div className="pt-14 min-h-screen bg-background">
            <div className="max-w-5xl mx-auto px-4 py-12">
                <div className="mb-10">
                    <h1 className="text-2xl font-bold text-gray-900">Choose a Template</h1>
                    <p className="text-sm text-gray-500 mt-1">Select a design to continue to the form.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    {templates.map((tpl) => {
                        const selected = formData.template === tpl.id;
                        return (
                            <div
                                key={tpl.id}
                                onClick={() => setTemplate(tpl.id)}
                                className={`card cursor-pointer transition-all p-4 ${selected ? 'ring-2 ring-primary' : 'hover:border-gray-300'}`}
                            >
                                <div className="relative rounded-lg overflow-hidden mb-4 aspect-[3/4] border border-gray-100">
                                    <img src={tpl.preview} alt={tpl.name} className="w-full h-full object-cover" />
                                    {selected && (
                                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                            <CheckCircle className="w-8 h-8 text-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{tpl.name}</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">{tpl.description}</p>
                                    </div>
                                    {selected && (
                                        <span className="text-xs bg-primary text-white px-2 py-1 rounded font-medium">Selected</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={() => navigate('/create')}
                        className="btn-primary px-6 py-2.5"
                    >
                        Continue <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
