import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PersonalDetails from '../components/form/PersonalDetails';
import FamilyDetails from '../components/form/FamilyDetails';
import EducationProfession from '../components/form/EducationProfession';
import Horoscope from '../components/form/Horoscope';
import PhotoUpload from '../components/form/PhotoUpload';
import { useFormContext } from '../context/FormContext';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

const steps = [
    { id: 'personal', title: 'Personal' },
    { id: 'family', title: 'Family' },
    { id: 'education', title: 'Education' },
    { id: 'horoscope', title: 'Horoscope' },
    { id: 'photo', title: 'Photo' },
];

export default function CreateBioData() {
    const [currentStep, setCurrentStep] = useState(0);
    const { formData } = useFormContext();
    const navigate = useNavigate();

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
            window.scrollTo(0, 0);
        } else {
            navigate('/preview');
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 0: return <PersonalDetails onNext={nextStep} />;
            case 1: return <FamilyDetails onNext={nextStep} onBack={prevStep} />;
            case 2: return <EducationProfession onNext={nextStep} onBack={prevStep} />;
            case 3: return <Horoscope onNext={nextStep} onBack={prevStep} />;
            case 4: return <PhotoUpload onNext={nextStep} onBack={prevStep} />;
            default: return null;
        }
    };

    return (
        <div className="pt-14 min-h-screen bg-background">
            <div className="max-w-2xl mx-auto px-4 py-10">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Create BioData</h1>
                    <p className="text-sm text-gray-500 mt-1">Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}</p>
                </div>

                {/* Stepper */}
                <div className="flex items-center gap-1 mb-8">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.id}>
                            <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${index === currentStep
                                    ? 'bg-primary text-white'
                                    : index < currentStep
                                        ? 'bg-primary/10 text-primary'
                                        : 'bg-gray-100 text-gray-400'
                                }`}>
                                {index < currentStep ? '✓' : index + 1}
                                <span className="hidden sm:inline">{step.title}</span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`flex-1 h-px ${index < currentStep ? 'bg-primary/30' : 'bg-gray-200'}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Step Content */}
                <div className="card mb-6">
                    {renderStep()}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={prevStep}
                        disabled={currentStep === 0}
                        className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${currentStep === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/preview')}
                            className="btn-outline text-sm py-2"
                        >
                            <Eye className="w-4 h-4" /> Preview
                        </button>
                        <button onClick={nextStep} className="btn-primary text-sm py-2">
                            {currentStep === steps.length - 1 ? 'Finish' : 'Next'} <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
