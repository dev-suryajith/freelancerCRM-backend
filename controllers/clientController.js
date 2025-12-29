const clients = require("../model/clientModel");
var jwt = require('jsonwebtoken');
const freelancers = require("../model/freelancerModel");
const projects = require("../model/projectModel");

exports.registerCilent = async (req, res) => {
    const { username, phone, email, password } = req.body;
    try {
        const existingUser = await freelancers.findOne({ email })
        if (existingUser) {
            res.status(404).json(`This email has already been registered`)
        } else {
            const newClients = new freelancers({
                freelancerName: username,
                phone,
                email,
                password,
                role: "freelancer"
            })
            await newClients.save()
            res.status(200).json(newClients)
        }
    } catch (error) {
        
        res.status(500).json(`Error registering user : ${error}`)
    }
}

// get all clients
exports.getAllClients = async (req, res) => {
    try {
        const allClients = await clients.find()
        if (allClients) {
            res.status(200).json(allClients)
        } else {
            res.status(303).json('No clients found')
        }
    } catch (error) {
        res.status(505).json(error)
    }
}


//update client
exports.updateClient = async (req, res) => {
    // res.status(200).json(req.payload)
    const { username, phone, role, freelancerMail, password, profile } = req.body
    const email = req.payload
    const uploadImages = req.file ? req.file.filename : profile
    try {
        const existingUser = await clients.findOneAndUpdate({ email: email }, { username, email, password, profile: uploadImages, phone, freelancerMail, role }, { new: true })
        res.status(200).json(existingUser)
    } catch (error) {
        console.log(`Error : ${error}`)
        res.status(501).json(error)
    }
}

exports.getFreelancerDetails = async (req, res) => {
    const email = req.payload
    console.log(email);

    try {
        const existingUser = await clients.findOne({ email })
        if (existingUser) {
            const freelancer = await freelancers.findOne({ email: existingUser.freelancerMail })
            if (freelancer) {
                res.status(200).json(freelancer)
            } else {
                res.status(404).json(`Freelancer Not Found`)
            }
        }
    } catch (error) {
        res.status(500).json(error)
    }

}

exports.getClientProjects = async (req, res) => {
    console.log('Inside Get All Client Projects')
    const email = req.payload
    try {
        const existingUser = await clients.findOne({ email })
        // console.log({ "existingUser": existingUser })
        if (existingUser) {
            const projectList = await projects.find({ clientMail: email })
            if (projectList) {
                console.log({ "projectList": projectList })
                res.status(200).json(projectList)
            } else {
                res.status(404).json(`Freelancer Not Found`)
            }
        }

    } catch (error) {
        res.status(500).json(error)
    }
}

