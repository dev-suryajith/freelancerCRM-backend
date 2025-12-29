require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./router')
require('./connection')
const http = require("http");
const socketIo = require("socket.io");

const CRM_Server = express()
CRM_Server.use(cors())
CRM_Server.use(express.json())
CRM_Server.use(router)

CRM_Server.use("/ProfileImageUploads", express.static("./ProfileImageUploads"))

const PORT = 3300

CRM_Server.listen(PORT, () => {
    console.log(`CRM Server Started Running At Port ${PORT}`)
})