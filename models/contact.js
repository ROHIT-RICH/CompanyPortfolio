

// ======================= models/Contact.js =======================
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    company: {
        type: String
    },
    phone: {
        type: String
    },
    service: {
        type: String
    },
    budget: {
        type: String
    },
    message: {
        type: String
    }
    
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);