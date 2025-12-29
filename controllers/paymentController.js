const payments = require('../model/paymentModel');
const projects = require('../model/projectModel');
const { Frontend_URL } = require('../urls');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.createStripePaymentSession = async (req, res) => {
    try {
        const { projectName, projectAmount, projectDescription, clientMail, freelancerMail, projectId } = req.body;

        const userMail = req.payload;

        // ✅ Ensure number
        const amount = Number(projectAmount);

        if (!amount || amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        // ✅ Check payment
        let payment = await payments.findOne({ projectId });

        // ✅ Create payment if not exists
        if (!payment) {
            payment = await payments.create({
                projectId,
                projectName,
                amount,
                status: "Pending",
                clientMail,
                freelancerMail
            });

        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: projectName,
                            description: projectDescription,
                        },
                        unit_amount: amount * 100,
                    },
                    quantity: 1,
                },
            ],
            metadata: {
                paymentId: payment._id.toString(),
                projectId,
                userMail,
                clientMail,
                freelancerMail
            },
            success_url: `${Frontend_URL}/success/${projectId}`,
            cancel_url: `${Frontend_URL}/cancel`,
        });

        return res.status(200).json({
            checkoutSessionURL: session.url
        });

    } catch (error) {
        console.error("Stripe Error:", error);
        return res.status(500).json({ error: error.message });
    }
};


exports.updatePaymentStatus = async (req, res) => {
    const { projectId, status, transactionId } = req.body;
    try {
        // Update payment
        const payment = await payments.findOneAndUpdate({ projectId }, { status, transactionId, paidAt: new Date() }, { new: true });
        // Update project
        const project = await projects.findOneAndUpdate({ _id: projectId }, { amountPaid: payment.projectAmount, paymentStatus: status, paymentDate: payment.paidAt, transactionId: payment.transactionId }, { new: true })

        res.status(200).json({ payment, project });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateTransactionId = async (req, res) => {
    console.log('Inside updateTransactionId');

    const { projectId } = req.body
    console.log({ "projectId": projectId });
    try {
        const payment = await payments.findOne({ projectId });
        if (payment) {
            const transactionId = payment.transactionId

            res.status(200).json({ transactionId });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
