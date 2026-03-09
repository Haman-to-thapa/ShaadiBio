const mongoose = require('mongoose');

const BiodataSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    personal: {
        fullName: String,
        gender: String,
        dob: String,
        age: String,
        height: String,
        religion: String,
        caste: String,
        education: String,
        occupation: String,
        income: String,
    },
    family: {
        fatherName: String,
        fatherOcc: String,
        motherName: String,
        motherOcc: String,
        siblings: String,
        familyType: String,
    },
    horoscope: {
        rashi: String,
        nakshatra: String,
        gothra: String,
        placeOfBirth: String,
        timeOfBirth: String,
    },
    photo: String,
    template: { type: String, default: 'classic' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Biodata', BiodataSchema);
