import React from 'react';
import { useFormContext } from '../../context/FormContext';

export default function EducationProfession() {
    const { formData, updateFormData } = useFormContext();

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData('personal', { [name]: value });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Education & Profession</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                    <label className="label">Highest Qualification</label>
                    <input
                        type="text"
                        name="education"
                        placeholder="e.g. B.Tech in Computer Science"
                        className="input"
                        value={formData.personal.education}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Occupation / Job Title</label>
                    <input
                        type="text"
                        name="occupation"
                        placeholder="e.g. Software Engineer"
                        className="input"
                        value={formData.personal.occupation}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Annual Income</label>
                    <input
                        type="text"
                        name="income"
                        placeholder="e.g. 12 LPA"
                        className="input"
                        value={formData.personal.income}
                        onChange={handleChange}
                    />
                </div>
            </div>
        </div>
    );
}
