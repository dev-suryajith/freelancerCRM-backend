const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    clientMail: {
      type: String,
      required: true,
    },

    freelancerMail: {
      type: String,
      required: true,
    },

    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "projects",
      required: true,
    },

    projectName: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },

    method: {
      type: String,
      default: "Stripe",
    },

    paidAt: {
      type: Date,
      default: null,
    },
    transactionId: {
      type: String
    }
  },
  { timestamps: true }
);

const payments = mongoose.model("payments", paymentSchema);
module.exports = payments;
