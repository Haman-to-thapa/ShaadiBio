import React from 'react';
import { useFormContext } from '../../context/FormContext';

export default function Horoscope() {
    const { formData, updateFormData } = useFormContext();

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData('horoscope', { [name]: value });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Horoscope Details (Optional)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="label">Rashi / Moon Sign</label>
                    <input
                        type="text"
                        name="rashi"
                        className="input"
                        value={formData.horoscope.rashi}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Nakshatra</label>
                    <input
                        type="text"
                        name="nakshatra"
                        className="input"
                        value={formData.horoscope.nakshatra}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Gothra</label>
                    <input
                        type="text"
                        name="gothra"
                        className="input"
                        value={formData.horoscope.gothra}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="label">Place of Birth</label>
                    <input
                        type="text"
                        name="placeOfBirth"
                        className="input"
                        value={formData.horoscope.placeOfBirth}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-span-1 md:col-span-2">
                    <label className="label">Time of Birth</label>
                    <input
                        type="time"
                        name="timeOfBirth"
                        className="input"
                        value={formData.horoscope.timeOfBirth}
                        onChange={handleChange}
                    />
                </div>
            </div>
        </div>
    );
}
