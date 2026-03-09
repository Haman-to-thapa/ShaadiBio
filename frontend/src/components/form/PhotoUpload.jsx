import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { Camera, X, UploadCloud } from 'lucide-react';

export default function PhotoUpload() {
    const { formData, setPhoto } = useFormContext();
    const [preview, setPreview] = useState(formData.photo);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
                setPhoto(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removePhoto = () => {
        setPreview(null);
        setPhoto(null);
    };

    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Profile Photo</h2>

            <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                {preview ? (
                    <div className="relative group">
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-56 h-56 object-cover rounded-2xl shadow-2xl border-4 border-white"
                        />
                        <button
                            onClick={removePhoto}
                            className="absolute -top-3 -right-3 bg-red-500 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <label className="cursor-pointer flex flex-col items-center gap-4">
                        <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                            <UploadCloud className="w-10 h-10" />
                        </div>
                        <div className="text-center">
                            <span className="text-lg font-bold text-primary">Click to upload photo</span>
                            <p className="text-sm text-gray-500 mt-1">PNG, JPG or JPEG (Max. 5MB)</p>
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </label>
                )}
            </div>

            <div className="bg-amber-50 p-4 rounded-xl flex gap-3 items-start">
                <Camera className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">
                    Note: A clear, professional photo significantly increases the impact of your biodata.
                    Ensure your face is well-lit and clearly visible.
                </p>
            </div>
        </div>
    );
}
