const express = require('express')
const router = express.Router()
const { registerCilent, updateClient, getAllClients, getFreelancerDetails, getClientProjects } = require('./controllers/clientController')
const jwtMiddleware = require('./middlewares/jwtMiddleware')
const { registerFreelancer, addClientProject, getAllFreelancerProjects, getAllFreelancerClients, updateFreelancer, getAllFreelancerPayments, deleteFreelancerProject, deleteFreelancerClient, updateProject, addClient, addProject, updateFreelancerClient } = require('./controllers/freelancerController')
const { login } = require('./controllers/loginController')
const multerConfig = require('./middlewares/profileImgMulterMiddleware')
const { sendResetMailCode, resetClietPassword, verifyCode } = require('./controllers/authController')
const { markPaymentPaid, createStripeSession, createStripePaymentSession, updatePaymentStatus, updateTransactionId } = require('./controllers/paymentController')
const { adminGetAllFreelancers, deleteFreelancer, editAdmin, adminGetAllPayments } = require('./controllers/adminController')
const { createOrGetChat } = require('./controllers/chatController')
const { getMessagesByChat } = require('./controllers/messageController')


router.post('/sendCode', sendResetMailCode)
router.post('/verifyCode', verifyCode)
router.put('/resetPassword', resetClietPassword)

// ------------------ Clients ------------------
router.post('/register', registerCilent)
router.post('/login', login)
router.put('/edit-client', jwtMiddleware, multerConfig.single("profile"), updateClient)
router.get('/allClients', getAllClients)
router.post('/getFreelancer', jwtMiddleware, getFreelancerDetails)
router.get('/getProjects', jwtMiddleware, getClientProjects)


// ------------------ Freelancer ------------------
router.post('/registerFreelancer', registerFreelancer)
router.post('/addProject', jwtMiddleware, addClientProject)
router.post('/add-Project', jwtMiddleware, addProject) //=>only add project
router.post('/addClient', jwtMiddleware, addClient)
router.get('/allProjects', jwtMiddleware, getAllFreelancerProjects)
router.get('/allclients', jwtMiddleware, getAllFreelancerClients)
router.get('/allFreelancerPayments', jwtMiddleware, getAllFreelancerPayments)
router.delete('/deleteFreelancerProject/:projectId', deleteFreelancerProject);
router.put('/updateProject/:projectId', updateProject);
router.delete('/deleteFreelancerClient/:clientId', deleteFreelancerClient);
router.put('/updateFreelancer', jwtMiddleware, multerConfig.single("profile"), updateFreelancer)
router.put('/updateFreelancerClient', jwtMiddleware, updateFreelancerClient)

// ------------------ Chat Routes ------------------
router.post('/createchat', createOrGetChat)
router.get("/:chatId", getMessagesByChat);

// ------------------ Messages ------------------
// router.post("/message", msgCtrl.sendMessage);
// router.get("/message/:chatId", msgCtrl.getMessages);


// ------------------ Stripe Payment ------------------
router.post("/make-payemnt", createStripePaymentSession);
router.post("/updatePaymentStatus", updatePaymentStatus);
router.post("/updateTransactionId", updateTransactionId);


// ------------------ Admin ------------------
router.get('/admin/allFreelancers', jwtMiddleware, adminGetAllFreelancers)
router.put('/admin/editAdmin', multerConfig.single("profile"), jwtMiddleware, editAdmin)
router.put('/admin/deleteFreelancer/:freelancerId', jwtMiddleware, deleteFreelancer)
router.get('/admin/allPayments', jwtMiddleware, adminGetAllPayments)


module.exports = router