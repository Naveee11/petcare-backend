const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    name: String,
    type: String,
    breed: String,
    age: Number,
    imageUrl: String,
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: [String],
    reminders: [String]
}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);
