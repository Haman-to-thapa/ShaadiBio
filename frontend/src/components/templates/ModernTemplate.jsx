import React from 'react';
import { User, Briefcase, Users, Moon } from 'lucide-react';

export default function ModernTemplate({ data }) {
    const { personal, family, horoscope, photo } = data;

    return (
        <div className="p-0 flex min-h-[297mm] bg-white text-gray-800 font-sans overflow-hidden">
            <div className="w-1/3 bg-primary text-white p-10 flex flex-col gap-10">
                {photo ? (
                    <div className="w-full aspect-square rounded-full border-8 border-secondary/20 overflow-hidden shadow-2xl">
                        <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                ) : (
                    <div className="w-full aspect-square rounded-full bg-secondary/10 flex items-center justify-center">
                        <User className="w-20 h-20 text-secondary/30" />
                    </div>
                )}

                <div className="space-y-6">
                    <h3 className="text-secondary font-bold uppercase tracking-wider text-sm border-b border-secondary/20 pb-2">Lifestyle</h3>
                    <div className="space-y-4 text-xs font-light">
                        <p><span className="font-bold text-secondary block uppercase mb-1">Height</span> {personal.height}</p>
                        <p><span className="font-bold text-secondary block uppercase mb-1">D.O.B</span> {personal.dob} ({personal.age} Yrs)</p>
                        <p><span className="font-bold text-secondary block uppercase mb-1">Community</span> {personal.religion} - {personal.caste}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-secondary font-bold uppercase tracking-wider text-sm border-b border-secondary/20 pb-2">Contact</h3>
                    <div className="space-y-4 text-xs font-light">
                        <p>Available on request through platform</p>
                    </div>
                </div>
            </div>

            <div className="w-2/3 p-12 flex flex-col gap-12">
                <div>
                    <h1 className="text-6xl font-serif text-primary font-black mb-2">{personal.fullName || 'Name'}</h1>
                    <div className="h-2 w-20 bg-secondary"></div>
                </div>

                <section>
                    <h2 className="flex items-center gap-3 text-xl font-bold text-primary mb-6 uppercase tracking-widest">
                        <Briefcase className="w-5 h-5 text-secondary" /> Profession & Education
                    </h2>
                    <div className="space-y-4 border-l-4 border-gray-100 pl-6">
                        <p className="text-sm">
                            <span className="font-bold block text-primary uppercase text-xs mb-1">Qualification</span>
                            {personal.education}
                        </p>
                        <p className="text-sm">
                            <span className="font-bold block text-primary uppercase text-xs mb-1">Career</span>
                            {personal.occupation} @ {personal.income}
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="flex items-center gap-3 text-xl font-bold text-primary mb-6 uppercase tracking-widest">
                        <Users className="w-5 h-5 text-secondary" /> Family Tree
                    </h2>
                    <div className="grid grid-cols-2 gap-y-6 gap-x-10 border-l-4 border-gray-100 pl-6">
                        <div className="text-sm">
                            <span className="font-bold block text-primary uppercase text-xs mb-1">Father</span>
                            {family.fatherName} ({family.fatherOcc})
                        </div>
                        <div className="text-sm">
                            <span className="font-bold block text-primary uppercase text-xs mb-1">Mother</span>
                            {family.motherName} ({family.motherOcc})
                        </div>
                        <div className="text-sm col-span-2">
                            <span className="font-bold block text-primary uppercase text-xs mb-1">Siblings & Type</span>
                            {family.siblings} - {family.familyType} Family
                        </div>
                    </div>
                </section>

                {horoscope.rashi && (
                    <section>
                        <h2 className="flex items-center gap-3 text-xl font-bold text-primary mb-6 uppercase tracking-widest">
                            <Moon className="w-5 h-5 text-secondary" /> Horoscope
                        </h2>
                        <div className="grid grid-cols-2 gap-4 border-l-4 border-gray-100 pl-6 text-sm">
                            <p><span className="font-bold">Rashi:</span> {horoscope.rashi}</p>
                            <p><span className="font-bold">Nakshatra:</span> {horoscope.nakshatra}</p>
                            <p><span className="font-bold">Gothra:</span> {horoscope.gothra}</p>
                            <p><span className="font-bold text-xs block opacity-50 uppercase">Birth Details</span> {horoscope.timeOfBirth} @ {horoscope.placeOfBirth}</p>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
