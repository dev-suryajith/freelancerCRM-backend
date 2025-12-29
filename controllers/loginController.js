const clients = require("../model/clientModel");
var jwt = require('jsonwebtoken');
const freelancers = require("../model/freelancerModel");
const admins = require("../model/adminModel");

exports.login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user =
            (await admins.findOne({ email })) ||
            (await freelancers.findOne({ email })) ||
            (await clients.findOne({ email })); 

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        } else {

            if (user.password == password) {
                var token = jwt.sign({ email: user.email }, process.env.JWT_SecretKey);
                res.status(200).json({ user, token })
            } else {
                res.status(405).json({ message: `Incorrect Password` })

            }
        }
    } catch (error) {
        res.status(500).json({ message: `Error logging in : ${error}` })
    }


}