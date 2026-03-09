import React from 'react';
import { useFormContext } from '../../context/FormContext';

export default function FamilyDetails() {
    const { formData, updateFormData } = useFormContext();

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData('family', { [name]: value });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Family Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Father's Name</label>
                    <input
                        type="text"
                        name="fatherName"
                        className="input"
                        value={formData.family.fatherName}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Father's Occupation</label>
                    <input
                        type="text"
                        name="fatherOcc"
                        className="input"
                        value={formData.family.fatherOcc}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Mother's Name</label>
                    <input
                        type="text"
                        name="motherName"
                        className="input"
                        value={formData.family.motherName}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Mother's Occupation</label>
                    <input
                        type="text"
                        name="motherOcc"
                        className="input"
                        value={formData.family.motherOcc}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Siblings</label>
                    <input
                        type="text"
                        name="siblings"
                        placeholder="e.g. 1 Brother, 2 Sisters"
                        className="input"
                        value={formData.family.siblings}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Family Type</label>
                    <select
                        name="familyType"
                        className="input"
                        value={formData.family.familyType}
                        onChange={handleChange}
                    >
                        <option value="">Select Family Type</option>
                        <option value="Nuclear">Nuclear</option>
                        <option value="Joint">Joint</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
