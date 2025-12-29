const clients = require("../model/clientModel")
const freelancers = require("../model/freelancerModel")
const payments = require("../model/paymentModel")
const projects = require("../model/projectModel")

exports.registerFreelancer = async (req, res) => {
    const { freelancerName, phone, email, password, subscriptionPlan } = req.body
    try {
        const existingFreelancer = await freelancers.findOne({ email })
        if (existingFreelancer) {
            res.status(404).json(`This email has already been registered`)
        } else {
            const newFreelancer = new freelancers({
                freelancerName,
                phone,
                email,
                password,
                role: "freelancer",
                subscriptionPlan
            })
            await newFreelancer.save()
            res.status(200).json(newFreelancer)
        }
    } catch (error) {
        res.status(500).json(`Error registering user : ${error}`)
    }
}

exports.addClientProject = async (req, res) => {
    console.log('Inside Add client & project controller')

    const {
        clientName, clientMail, clientPhone,
        projectName, projectStus, projectDeadline,
        projectAmount, projectDescription
    } = req.body

    const freelancerMail = req.payload   // email of the freelancer

    try {
        // 1) Check if freelancer exists
        const existingFreelancer = await freelancers.findOne({ email: freelancerMail })
        if (!existingFreelancer) {
            return res.status(405).json({ error: "Freelancer Not Found", freelancerMail })
        }

        // 2) Check if client already exists
        const existingClient = await clients.findOne({ email: clientMail })
        if (existingClient) {
            return res.status(404).json('Client Already Exist. Add Project from Project Panel.')
        }

        // 3) Create new client
        const newClient = new clients({
            username: clientName,
            phone: clientPhone,
            email: clientMail,
            profile: "",
            role: "client",
            freelancerMail
        })
        await newClient.save()

        // 4) Create project for this client
        const newProject = new projects({
            freelancerMail,
            clientMail,
            projectName,
            projectStatus,
            projectDeadline,
            projectAmount,
            projectDescription
        })
        await newProject.save()

        // 5) Add clientMail to freelancer's clientList
        const updatedFreelancer = await freelancers.findOneAndUpdate(
            { email: freelancerMail },
            { $addToSet: { projectList: newProject._id } },  // Prevent duplicates
            { new: true }
        )


        res.status(200).json({ newClient, newProject, updatedFreelancer })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.addProject = async (req, res) => {
    console.log("Inside Add Project Controller");

    const {
        clientMail,
        projectName,
        projectDeadline,
        projectAmount,
        projectDescription,
    } = req.body;

    const freelancerMail = req.payload; // from JWT middleware

    try {
        /* ---------------- 1. Check freelancer ---------------- */
        const existingFreelancer = await freelancers.findOne({
            email: freelancerMail,
        });

        if (!existingFreelancer) {
            return res.status(404).json({
                error: "Freelancer not found",
            });
        }

        /* ---------------- 2. Check client ---------------- */
        const existingClient = await clients.findOne({
            email: clientMail,
        });

        if (!existingClient) {
            return res.status(404).json({
                error: "Client not found. Please add client first.",
            });
        }

        /* ---------------- 3. Create project ---------------- */
        const newProject = new projects({
            freelancerMail,
            clientMail,
            projectName,
            projectStatus: "Pending",
            projectDeadline,
            projectAmount,
            projectDescription,
        });

        await newProject.save();

        /* ---------------- 4. Attach project to freelancer ---------------- */
        await freelancers.findOneAndUpdate(
            { email: freelancerMail },
            { $addToSet: { projectList: newProject._id } }, // no duplicates
            { new: true }
        );


        /* ---------------- SUCCESS ---------------- */
        res.status(200).json({
            message: "Project added successfully",
            project: newProject,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Internal server error",
            details: error.message,
        });
    }
};


exports.addClient = async (req, res) => {
    console.log('Inside Add project controller')

    const { clientName, clientMail, clientPhone } = req.body

    const freelancerMail = req.payload   // email of the freelancer

    try {
        // 1) Check if freelancer exists
        const existingFreelancer = await freelancers.findOne({ email: freelancerMail })
        if (!existingFreelancer) {
            return res.status(405).json({ error: "Freelancer Not Found", freelancerMail })
        }

        // 2) Check if client already exists
        const existingClient = await clients.findOne({ email: clientMail })
        if (existingClient) {
            return res.status(404).json('Client Already Exist.')
        }

        // 3) Create new client
        const newClient = new clients({
            username: clientName,
            phone: clientPhone,
            email: clientMail,
            profile: "",
            role: "client",
            freelancerMail
        })
        await newClient.save()


        // 5) Add clientMail to freelancer's clientList
        const updatedFreelancer = await freelancers.findOneAndUpdate(
            { email: freelancerMail },
            { $addToSet: { clientList: clientMail } },
            { new: true }
        )


        res.status(200).json({ newClient, updatedFreelancer })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.updateFreelancerClient = async (req, res) => {
    console.log(req.body);

    const { clientId, clientName, clientMail, clientPhone } = req.body
    const freelancerMail = req.payload

    try {
        const existingClient = await clients.findByIdAndUpdate({ _id: clientId }, { username: clientName, phone: clientPhone, email: clientMail })
        res.status(200).json(existingClient)
    } catch (error) {
        console.log(`Error : ${error}`)
        res.status(501).json(error)
    }
}

exports.updateFreelancer = async (req, res) => {
    console.log(req.body);

    const { freelancerName, phone, role, password, profile } = req.body
    const email = req.payload
    const uploadImages = req.file ? req.file.filename : profile
    try {
        const existingUser = await freelancers.findOneAndUpdate({ email: email }, { freelancerName, email, password, profile: uploadImages, phone, role }, { new: true })
        res.status(200).json(existingUser)
    } catch (error) {
        console.log(`Error : ${error}`)
        res.status(501).json(error)
    }
}


exports.getAllFreelancerProjects = async (req, res) => {
    const freelancerMail = req.payload
    try {
        const allFreelancerProjects = await projects.find({ freelancerMail })
        if (allFreelancerProjects) {
            res.status(200).json(allFreelancerProjects)
        } else {
            res.status(404).json('No Projects Found')
        }
    } catch (error) {
        res.status(505).json(error)
    }
}


exports.getAllFreelancerClients = async (req, res) => {
    const freelancerMail = req.payload
    try {
        const allFreelancerClients = await clients.find({ freelancerMail })
        if (allFreelancerClients) {
            res.status(200).json(allFreelancerClients)
        } else {
            res.status(404).json('No Projects Found')
        }
    } catch (error) {
        res.status(505).json(error)
    }
}


exports.getAllFreelancerPayments = async (req, res) => {
    const freelancerMail = req.payload
    try {
        const allFreelancerPayments = await payments.find({ freelancerMail })
        if (allFreelancerPayments) {
            res.status(200).json(allFreelancerPayments)
        } else {
            res.status(404).json('No Projects Found')
        }
    } catch (error) {
        res.status(505).json(error)
    }
}

exports.deleteFreelancerProject = async (req, res) => {
    const { projectId } = req.params; // get from URL
    try {
        const project = await projects.findByIdAndDelete(projectId);
        if (!project) return res.status(404).json("No Projects Found");
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteFreelancerClient = async (req, res) => {
    const { clientId } = req.params; // get from URL
    console.log(clientId)
    try {
        const client = await clients.findByIdAndDelete(clientId);
        if (!client) return res.status(404).json("No Clients Found");
        res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};



exports.updateProject = async (req, res) => {
    const { projectId } = req.params;
    console.log(projectId);
    // URL param
    const updateData = req.body;          // data to update

    try {
        const project = await projects.findByIdAndUpdate(
            projectId,          // ✅ pass ID directly
            updateData,         // ✅ fields to update
            { new: true }       // ✅ return updated document
        );

        if (!project) {
            return res.status(404).json("No Project Found");
        }

        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
