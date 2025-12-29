const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
    members: [
        {
            type: String
        },
    ],
}, { timestamps: true });

const chats = mongoose.model("chats", chatSchema);
module.exports = chats
