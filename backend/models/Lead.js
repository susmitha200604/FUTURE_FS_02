const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({

    // BASIC INFO
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true
    },

    source: {
        type: String,
        required: true
    },

    // CRM STATUS FLOW
    status: {
        type: String,
        enum: ["new", "contacted", "converted"],
        default: "new"
    },

    // 🟡 EXTRA CRM FEATURES (IMPORTANT FOR TASK 2)
    
    notes: {
        type: String,
        default: ""
    },

    followUpDate: {
        type: Date,
        default: null
    },

    // AUTO TIMESTAMP
    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Lead", leadSchema);