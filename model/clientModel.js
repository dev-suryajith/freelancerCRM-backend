const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true
    },
    freelancerMail: {
        type: String,
        require: true
    },
    password: {
        type: String
        // required: true
    },
    profile: {
        type: String
    }
});

const clients = mongoose.model("clients", clientSchema);
module.exports = clients
