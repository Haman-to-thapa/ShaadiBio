import { createContext, useContext, useState } from 'react';

const FormContext = createContext();

export function FormProvider({ children }) {
    const [formData, setFormData] = useState({
        personal: {
            fullName: '',
            gender: '',
            dob: '',
            age: '',
            height: '',
            religion: '',
            caste: '',
            education: '',
            occupation: '',
            income: '',
        },
        family: {
            fatherName: '',
            fatherOcc: '',
            motherName: '',
            motherOcc: '',
            siblings: '',
            familyType: '',
        },
        horoscope: {
            rashi: '',
            nakshatra: '',
            gothra: '',
            placeOfBirth: '',
            timeOfBirth: '',
        },
        photo: null,
        template: 'classic',
    });

    const updateFormData = (section, data) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], ...data }
        }));
    };

    const setPhoto = (photo) => {
        setFormData(prev => ({ ...prev, photo }));
    };

    const setTemplate = (template) => {
        setFormData(prev => ({ ...prev, template }));
    };

    const resetForm = () => {
        setFormData({
            personal: { fullName: '', gender: '', dob: '', age: '', height: '', religion: '', caste: '', education: '', occupation: '', income: '' },
            family: { fatherName: '', fatherOcc: '', motherName: '', motherOcc: '', siblings: '', familyType: '' },
            horoscope: { rashi: '', nakshatra: '', gothra: '', placeOfBirth: '', timeOfBirth: '' },
            photo: null,
            template: 'classic',
        });
    };

    return (
        <FormContext.Provider value={{ formData, updateFormData, setPhoto, setTemplate, resetForm }}>
            {children}
        </FormContext.Provider>
    );
}

export function useFormContext() {
    return useContext(FormContext);
}
