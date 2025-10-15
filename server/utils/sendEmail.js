const nodemailer = require('nodemailer');

// Minimal email sender. In development, log to console instead of sending.
async function sendEmail({ email, subject, template, data }) {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[DEV EMAIL] to=${email}, subject=${subject}, template=${template}`, data || {});
    return { success: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587', 10),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // Very simple template rendering
  const html = `<div>
    <h2>${subject}</h2>
    <pre>${JSON.stringify(data || {}, null, 2)}</pre>
  </div>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'Study Buddy <noreply@studybuddy.com>',
    to: email,
    subject,
    html,
  });

  return { success: true };
}

module.exports = sendEmail;





