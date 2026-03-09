import React, { useEffect, useState } from 'react';
import { useFormContext } from '../../context/FormContext';

export default function PersonalDetails() {
    const { formData, updateFormData } = useFormContext();

    useEffect(() => {
        if (formData.personal.dob) {
            const birthDate = new Date(formData.personal.dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            if (age > 0) {
                updateFormData('personal', { age: age.toString() });
            }
        }
    }, [formData.personal.dob]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData('personal', { [name]: value });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Personal Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                    <label className="label">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        placeholder="e.g. Rahul Sharma"
                        className="input"
                        value={formData.personal.fullName}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">Gender</label>
                    <select
                        name="gender"
                        className="input"
                        value={formData.personal.gender}
                        onChange={handleChange}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label className="label">Date of Birth</label>
                    <input
                        type="date"
                        name="dob"
                        className="input"
                        value={formData.personal.dob}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">Age (Auto-calculated)</label>
                    <input
                        type="text"
                        name="age"
                        readOnly
                        placeholder="Select DOB first"
                        className="input bg-gray-50 cursor-not-allowed"
                        value={formData.personal.age}
                    />
                </div>

                <div>
                    <label className="label">Height</label>
                    <input
                        type="text"
                        name="height"
                        placeholder="e.g. 5' 10&quot;"
                        className="input"
                        value={formData.personal.height}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">Religion</label>
                    <input
                        type="text"
                        name="religion"
                        placeholder="e.g. Hindu"
                        className="input"
                        value={formData.personal.religion}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">Caste / Sub-Caste</label>
                    <input
                        type="text"
                        name="caste"
                        placeholder="e.g. Brahmin"
                        className="input"
                        value={formData.personal.caste}
                        onChange={handleChange}
                    />
                </div>
            </div>
        </div>
    );
}
