const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter;

if (env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
}

const emailService = {
  sendPasswordReset: async (toEmail, token) => {
    if (!transporter) {
      console.warn('[EmailService] No SMTP config — skipping password reset email');
      return;
    }
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${token}`;
    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to: toEmail,
      subject: 'Password Reset Request',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 1 hour.</p>`,
    });
  },

  sendWelcome: async (toEmail, name) => {
    if (!transporter) return;
    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to: toEmail,
      subject: 'Welcome to WA CRM!',
      html: `<p>Hi ${name},</p><p>Welcome! Start by connecting your WhatsApp Business account.</p>`,
    });
  },
};

module.exports = emailService;
