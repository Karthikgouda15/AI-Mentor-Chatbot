const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // 1) Create a transporter
  // If SMTP credentials are provided, use them. Otherwise, log to console for development.
  if (process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 2) Define the email options
    const mailOptions = {
      from: `AI Mentor <${process.env.FROM_EMAIL}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      // html:
    };

    // 3) Actually send the email
    await transporter.sendMail(mailOptions);
  } else {
    // FALLBACK: Log to console in development if no SMTP credentials exist
    console.log('-------------------------------------------');
    console.log('EMAIL SIMULATION (No SMTP credentials found)');
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message: ${options.message}`);
    console.log('-------------------------------------------');
  }
};

module.exports = sendEmail;
