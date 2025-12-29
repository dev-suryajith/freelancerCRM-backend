const admins = require("../model/adminModel")
const clients = require("../model/clientModel")
const freelancers = require("../model/freelancerModel")
const payments = require("../model/paymentModel")
const projects = require("../model/projectModel")

exports.adminGetAllFreelancers = async (req, res) => {
    const adminMail = req.payload
    try {
        if (adminMail) {
            const freelancerList = await freelancers.find()
            if (!freelancerList) return res.status(404).json("No Freelancers Found");
            res.status(200).json(freelancerList);
        }
    } catch (error) {
        res.status(500).json(error);
    }
}
exports.editAdmin = async (req, res) => {
    const email = req.payload
    console.log(email);

    const { username, phone, role, password, profile } = req.body
    console.log(`Incoming Req.body:  ${username}, ${phone}, ${role}, ${password}, ${profile} `)
    const uploadImages = req.file ? req.file.filename : profile
    try {
        if (email) {
            // console.log(email);
            const admin = await admins.findOneAndUpdate({ email }, { username, email, password, profile: uploadImages, phone:phone, role }, { new: true })
            res.status(200).json(admin);
            if (!admin) return res.status(404).json("No Admin Found");
            console.log(`Updated Data : ${admin}`);
        }
    } catch (error) {
        res.status(500).json(error);
    }
}
exports.deleteFreelancer = async (req, res) => {
    const adminMail = req.payload
    const { freelancerId } = req.params
    try {
        if (adminMail) {
            const freelancerList = await freelancers.findByIdAndDelete(freelancerId)
            if (!freelancerList) return res.status(404).json("No Freelancers Found");
            res.status(200).json(freelancerList);
        }
    } catch (error) {
        res.status(500).json(error);
    }
}

exports.adminGetAllPayments = async (req, res) => {
    const adminMail = req.payload
    try {
        if (adminMail) {
            const paymentList = await payments.find()
            if (!paymentList) return res.status(404).json("No Payments Found");
            console.log(paymentList);
            res.status(200).json(paymentList);
        }
    } catch (error) {
        res.status(500).json(error);
    }
}