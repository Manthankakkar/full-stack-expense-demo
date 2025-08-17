const SibApiV3Sdk = require('sib-api-v3-sdk');
const User = require('../models/user'); // your User model
const crypto = require('crypto');

const bcrypt=require("bcrypt")
// Configure Sendinblue
const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.SENDINBLUE_API_KEY; // store your key in .env

const sendSmtpEmail = new SibApiV3Sdk.TransactionalEmailsApi();

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Generate reset token
        const token = crypto.randomBytes(20).toString('hex');
        const expiry = Date.now() + 3600000; // 1 hour

        user.resetToken = token;
        user.resetTokenExpiry = expiry;
        await user.save();

        // Create reset URL
        const resetUrl = `http://localhost:3000/reset-password.html?token=${token}&email=${email}`;

        // Send email using Sendinblue
        const sendSmtpEmailInput = {
            sender: { name: 'Expense tracker app', email: 'manthankakkar05@gmail.com' },
            to: [{ email: email }],
            subject: 'Password Reset Request',
            htmlContent: `<p>You requested a password reset. Click the link below to reset your password:</p>
                          <a href="${resetUrl}">Reset Password</a>
                          <p>This link will expire in 1 hour.</p>`
        };

        await sendSmtpEmail.sendTransacEmail(sendSmtpEmailInput);

        return res.status(200).json({ message: "Password reset email sent successfully" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
};


exports.resetPassword = async (req, res) => {
    const { token, email, newPassword } = req.body;
    try {
        const user = await User.findOne({ where: { email, resetToken: token } });
        if (!user || user.resetTokenExpiry < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired token" });
        }
        const hashednewPassword=await bcrypt.hash(newPassword,10)
        user.password = hashednewPassword; // hash it if needed
        user.resetToken = null;
        user.resetTokenExpiry = null;
        await user.save();

        return res.status(200).json({ message: "Password reset successfully" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
};
