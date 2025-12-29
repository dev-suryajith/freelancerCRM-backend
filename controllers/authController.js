const clients = require("../model/clientModel");
const { Frontend_URL } = require("../urls");
const sendMail = require("../utils/mailer");

const serverURL = Frontend_URL
let generatedCode = "";
let codeEmail = ""; // to track which email the code belongs to

// Generate & send code
exports.sendResetMailCode = async (req, res) => {
  const { email } = req.body;
  // const email = 'suryajiths08@gmail.com';
  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    let code = "";
    const digits = "0123456789";
    for (let i = 0; i < 5; i++) {
      code += digits[Math.floor(Math.random() * digits.length)];
    }

    generatedCode = code;
    codeEmail = email;

    await sendMail({
      to: email,
      subject: "Your Password Reset Code",
      html: `
  <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; background: #f7f8fa; border-radius: 10px; border: 1px solid #e1e1e1;">
      
      <h2 style="text-align: center; color: #333; margin-bottom: 10px;">
          Password Reset Verification
      </h2>

      <p style="font-size: 15px; color: #555; text-align: center;">
          Use the verification code below to reset your password.
      </p>

      <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #2c3e50; text-align: center; margin: 25px 0;">
          ${code}
      </div>

      <p style="font-size: 15px; color: #555; text-align: center; margin-bottom: 30px;">
          This code is valid for <strong>10 minutes</strong>.
      </p>

      <div style="text-align: center;">
          <a href="${serverURL}/set-password/${email}" 
              style="
                display: inline-block;
                background: linear-gradient(90deg, #2563eb, #4f46e5);
                color: white;
                padding: 12px 28px;
                border-radius: 8px;
                text-decoration: none;
                font-size: 16px;
                font-weight: bold;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
              ">
              Verify Email
          </a>
      </div>

      <p style="text-align: center; font-size: 13px; color: #888; margin-top: 25px;">
          If you did not request this, you can safely ignore this email.
      </p>

  </div>
`

    });

    console.log(codeEmail);
    console.log({ 'generatedCode': generatedCode });
    res.status(200).json({ message: `Code sent to email!: ${code}` });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send code", error });
  }
};

// Reset password
exports.resetClietPassword = async (req, res) => {
  try {
    const { clientMail, password } = req.body;
    const updatedClient = await clients.findOneAndUpdate(
      { email: clientMail },
      { password },
      { new: true }
    );

    // reset code
    generatedCode = "";
    codeEmail = "";

    return res.status(200).json({
      message: "Password updated successfully",
      client: updatedClient,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error });
  }
};

exports.verifyCode = async (req, res) => {
  try {
    console.log('Inside verifyCode');

    const { verificationCode } = req.body;

    console.log({ 'generatedCode': generatedCode });
    console.log({ 'verificationCode': verificationCode });
    if (generatedCode == verificationCode) {
      return res.status(200).json({ codeVerified: true })
    } else {
      return res.status(400).json({ message: "Incorrect verification code" });
    }

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error });
  }
};