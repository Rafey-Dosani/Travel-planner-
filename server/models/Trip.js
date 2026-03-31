const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
    destination: { type: String, required: true },
    days: { type: Number, required: true },
    type: { type: String, required: true },
    date_created: { type: String },
    image: { type: String, default: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80' },
    itinerary_data: { type: Object, required: true }
});

module.exports = mongoose.model('Trip', TripSchema);
