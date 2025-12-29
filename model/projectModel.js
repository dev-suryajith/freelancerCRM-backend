const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
    {
        freelancerMail: {
            type: String,
            require: true
        },
        clientMail: {
            type: String,
            require: true
        },
        projectName: {
            type: String,
            require: true
        },
        projectStatus: {
            type: String,
            require: true
        },
        projectAmount: {
            type: String,
            require: true
        },
        projectDescription: {
            type: String,
            require: true
        },
        projectDeadline: {
            type: String,
            require: true
        },
        paymentStatus: {
            type: String
        },
        totalAmountPaid: {
            type: String
        },
        paymentDate: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
)

const projects = mongoose.model("projects", projectSchema)
module.exports = projects