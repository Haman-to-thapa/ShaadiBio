import React, { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, Edit, Save, CheckCircle, ChevronLeft } from 'lucide-react';
import ClassicTemplate from '../components/templates/ClassicTemplate';
import ModernTemplate from '../components/templates/ModernTemplate';
import { saveBiodata } from '../api';

export default function Preview() {
    const { formData } = useFormContext();
    const navigate = useNavigate();
    const biodataRef = useRef();
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [error, setError] = useState(null);

    const downloadPDF = async () => {
        setIsGenerating(true);
        try {
            const element = biodataRef.current;
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`BioData_${formData.personal.fullName.replace(/\s+/g, '_') || 'ShaadiBio'}.pdf`);
        } catch (err) {
            console.error('PDF Error:', err);
            setError('Failed to generate PDF. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSave = async () => {
        try {
            setIsGenerating(true);
            const user = JSON.parse(localStorage.getItem('shaadi_user') || '{}');
            const dataToSave = {
                ...formData,
                userId: user.email || 'guest'
            };
            await saveBiodata(dataToSave);
            setIsSaved(true);
            setTimeout(() => setIsSaved(false), 3000);
        } catch (err) {
            console.error('Save Error:', err);
            setError('Failed to save to dashboard. Connect to backend?');
        } finally {
            setIsGenerating(false);
        }
    };

    const renderTemplate = () => {
        switch (formData.template) {
            case 'modern': return <ModernTemplate data={formData} />;
            default: return <ClassicTemplate data={formData} />;
        }
    };

    return (
        <div className="container py-28 pb-20">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                <div className="w-full lg:w-1/3 space-y-6">
                    <div className="card sticky top-28 border border-gray-100 shadow-sm">
                        <Link to="/create" className="text-sm text-primary flex items-center gap-1 mb-6 hover:underline">
                            <ChevronLeft className="w-4 h-4" /> Edit Details
                        </Link>
                        <h2 className="text-3xl font-serif font-bold text-primary mb-2">Review BioData</h2>
                        <p className="text-gray-500 mb-8">Your professional biodata is ready for preview.</p>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm mb-6 border border-red-100">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <button
                                onClick={handleSave}
                                disabled={isGenerating}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isSaved ? 'bg-green-600 text-white' : 'bg-secondary text-primary hover:shadow-lg'}`}
                            >
                                {isSaved ? <><CheckCircle className="w-5 h-5" /> Saved to Dashboard</> : <><Save className="w-5 h-5" /> Save to Dashboard</>}
                            </button>

                            <button
                                onClick={downloadPDF}
                                disabled={isGenerating}
                                className="btn-primary w-full py-4 flex items-center justify-center gap-2 shadow-lg"
                            >
                                {isGenerating ? 'Processing...' : <><Download className="w-5 h-5" /> Download PDF</>}
                            </button>

                            <button
                                onClick={() => navigate('/templates')}
                                className="w-full py-4 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                            >
                                Change Design
                            </button>
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <p className="text-xs text-center text-gray-400">
                                Tips: Ensure all details are correct before downloading.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-2/3">
                    <div className="bg-gray-200 p-4 md:p-10 rounded-3xl shadow-inner flex justify-center overflow-auto max-h-[900px] custom-scrollbar">
                        <div ref={biodataRef} className="w-full max-w-[210mm] shadow-2xl bg-white origin-top">
                            {renderTemplate()}
                        </div>
                    </div>
                    <p className="text-center text-gray-400 text-xs mt-4 italic">
                        Preview might look slightly different than the final PDF.
                    </p>
                </div>
            </div>
        </div>
    );
}
