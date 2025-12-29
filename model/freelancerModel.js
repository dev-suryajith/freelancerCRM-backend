const mongoose = require('mongoose')

const freelancerSchema = new mongoose.Schema({
    freelancerName: {
        type: String,
        require: true
    },
    profilePhoto: {
        type: String
    },
    phone: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    role: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    clientList: {
        type: Array
    },
    projectList: {
        type: Array
    },
    profile: {
        type: String
    }

})

const freelancers = mongoose.model("freelancer", freelancerSchema)
module.exports = freelancers