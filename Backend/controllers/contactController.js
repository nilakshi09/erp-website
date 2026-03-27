const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
    }

    // Save to MongoDB
    await Contact.create({ name, email, service, message });

    // Send email notification to admin (only when env vars are set)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: `"NextGen ERP Contact" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          subject: `New ERP Demo Request — ${service || 'General'}`,
          html: `
            <h2>New Demo / Contact Request</h2>
            <table cellpadding="8" style="border-collapse:collapse; font-family:sans-serif;">
              <tr><td><b>Name</b></td><td>${name}</td></tr>
              <tr><td><b>Email</b></td><td>${email}</td></tr>
              <tr><td><b>Service</b></td><td>${service || '—'}</td></tr>
              <tr><td><b>Message</b></td><td>${message}</td></tr>
            </table>
          `,
        });
      } catch (mailErr) {
        // Email failure is non-fatal — request is already saved
        console.error('[Contact] Email send failed:', mailErr.message);
      }
    }

    return res.status(200).json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('[Contact] Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};
