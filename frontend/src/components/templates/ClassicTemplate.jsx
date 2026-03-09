import React from 'react';
import { Heart, Stars } from 'lucide-react';

export default function ClassicTemplate({ data }) {
    const { personal, family, horoscope, photo } = data;

    return (
        <div className="p-12 border-[12px] border-primary min-h-[297mm] bg-white text-gray-800 relative font-serif">
            <div className="absolute top-0 left-0 w-full h-2 bg-secondary"></div>

            <div className="text-center mb-10 border-b-2 border-primary/20 pb-8">
                <Stars className="w-10 h-10 text-primary mx-auto mb-4" />
                <h1 className="text-5xl font-bold text-primary mb-2 uppercase tracking-tighter">Marriage Bio-Data</h1>
            </div>

            <div className="flex gap-10 mb-12">
                {photo && (
                    <div className="w-48 h-60 border-4 border-primary flex-shrink-0 shadow-lg overflow-hidden">
                        <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                )}
                <div className="flex-grow space-y-4">
                    <h2 className="text-3xl font-bold text-primary mb-4 border-b border-primary/10">{personal.fullName || 'Full Name'}</h2>
                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                        <p><span className="font-bold">Gender:</span> {personal.gender}</p>
                        <p><span className="font-bold">Height:</span> {personal.height}</p>
                        <p><span className="font-bold">Date of Birth:</span> {personal.dob}</p>
                        <p><span className="font-bold">Age:</span> {personal.age}</p>
                        <p><span className="font-bold">Religion:</span> {personal.religion}</p>
                        <p><span className="font-bold">Caste:</span> {personal.caste}</p>
                    </div>
                </div>
            </div>

            <section className="mb-10">
                <h3 className="bg-primary text-secondary px-4 py-1 text-lg font-bold uppercase mb-4">Educational & Professional</h3>
                <div className="grid grid-cols-1 gap-3 px-2 text-sm">
                    <p><span className="font-bold">Qualification:</span> {personal.education}</p>
                    <p><span className="font-bold">Occupation:</span> {personal.occupation}</p>
                    <p><span className="font-bold">Income:</span> {personal.income}</p>
                </div>
            </section>

            <section className="mb-10">
                <h3 className="bg-primary text-secondary px-4 py-1 text-lg font-bold uppercase mb-4">Family Background</h3>
                <div className="grid grid-cols-2 gap-y-3 px-2 text-sm">
                    <p><span className="font-bold">Father's Name:</span> {family.fatherName}</p>
                    <p><span className="font-bold">Occupation:</span> {family.fatherOcc}</p>
                    <p><span className="font-bold">Mother's Name:</span> {family.motherName}</p>
                    <p><span className="font-bold">Occupation:</span> {family.motherOcc}</p>
                    <p className="col-span-2"><span className="font-bold">Siblings:</span> {family.siblings}</p>
                    <p><span className="font-bold">Family Type:</span> {family.familyType}</p>
                </div>
            </section>

            {horoscope.rashi && (
                <section>
                    <h3 className="bg-primary text-secondary px-4 py-1 text-lg font-bold uppercase mb-4">Horoscope Details</h3>
                    <div className="grid grid-cols-2 gap-y-3 px-2 text-sm">
                        <p><span className="font-bold">Rashi:</span> {horoscope.rashi}</p>
                        <p><span className="font-bold">Nakshatra:</span> {horoscope.nakshatra}</p>
                        <p><span className="font-bold">Gothra:</span> {horoscope.gothra}</p>
                        <p><span className="font-bold">Place of Birth:</span> {horoscope.placeOfBirth}</p>
                        <p><span className="font-bold">Time of Birth:</span> {horoscope.timeOfBirth}</p>
                    </div>
                </section>
            )}

            <div className="absolute bottom-4 right-12 text-primary opacity-20 flex items-center gap-2">
                <Heart className="w-5 h-5 fill-primary" />
                <span className="text-xs italic font-sans font-bold uppercase tracking-widest">ShaadiBio</span>
            </div>
        </div>
    );
}
