const nodemailer = require('nodemailer');

let transporter = null;

const initTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT, 10) || 587,
      secure: process.env.EMAIL_PORT == 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
    console.log('[EmailService] SMTP transporter initialized with configured credentials.');
  } else {
    console.log('[EmailService] No SMTP credentials in .env. Falling back to console simulation mode.');
  }
};

initTransporter();

/**
 * Send event registration confirmation email
 */
async function sendRegistrationConfirmation({
  toEmail,
  fullName,
  eventTitle,
  eventDate,
  eventTime,
  eventVenue,
  eventMode,
  registrationId,
  speakerName,
}) {
  const formattedDate = new Date(eventDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const subject = `Registration Confirmed — ${eventTitle}`;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .header { background: #002855; color: #ffffff; padding: 24px 30px; text-align: center; }
        .header h1 { margin: 0 0 4px 0; font-size: 20px; letter-spacing: 0.5px; }
        .header p { margin: 0; font-size: 13px; color: #93c5fd; font-weight: 500; }
        .content { padding: 30px; }
        .greeting { font-size: 17px; font-weight: 600; color: #0f172a; margin-bottom: 12px; }
        .badge-box { background: #f0f9ff; border: 1px dashed #0284c7; border-radius: 6px; padding: 16px; margin: 20px 0; text-align: center; }
        .badge-title { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #0369a1; font-weight: 700; }
        .badge-id { font-size: 22px; font-weight: 800; color: #002855; letter-spacing: 1px; margin-top: 4px; }
        .details-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .details-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .details-table td.label { font-weight: 600; color: #64748b; width: 35%; }
        .details-table td.value { color: #0f172a; font-weight: 500; }
        .footer { background: #f8fafc; padding: 20px 30px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>IEEE COMPUTER SOCIETY</h1>
          <p>Advancing Technology for Humanity</p>
        </div>
        <div class="content">
          <p class="greeting">Hello ${fullName},</p>
          <p>Your registration for <strong>${eventTitle}</strong> has been successfully confirmed.</p>
          
          <div class="badge-box">
            <div class="badge-title">Official Registration ID</div>
            <div class="badge-id">${registrationId}</div>
          </div>

          <table class="details-table">
            <tr>
              <td class="label">Event</td>
              <td class="value">${eventTitle}</td>
            </tr>
            <tr>
              <td class="label">Date</td>
              <td class="value">${formattedDate}</td>
            </tr>
            <tr>
              <td class="label">Time</td>
              <td class="value">${eventTime}</td>
            </tr>
            <tr>
              <td class="label">Venue / Platform</td>
              <td class="value">${eventVenue} (${eventMode})</td>
            </tr>
            ${speakerName ? `
            <tr>
              <td class="label">Key Speaker</td>
              <td class="value">${speakerName}</td>
            </tr>` : ''}
          </table>

          <p style="font-size: 13px; color: #475569;">
            Please present this Registration ID upon entry or retain it for access credentials. If you have any inquiries, feel free to contact the IEEE CS organizing committee.
          </p>
        </div>
        <div class="footer">
          <p style="margin: 0 0 6px 0;"><strong>IEEE Computer Society Student Branch Chapter</strong></p>
          <p style="margin: 0;">This is an automated confirmation. Please do not reply directly to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const textContent = `
Registration Confirmed — ${eventTitle}

Hello ${fullName},

Your registration for ${eventTitle} has been successfully confirmed.

Event: ${eventTitle}
Date: ${formattedDate}
Time: ${eventTime}
Venue: ${eventVenue} (${eventMode})
${speakerName ? `Speaker: ${speakerName}\n` : ''}
Registration ID: ${registrationId}

Thank you for registering with IEEE Computer Society.

Regards,
IEEE Computer Society
  `.trim();

  // If live transporter configured, send it
  if (transporter) {
    try {
      const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM || '"IEEE Computer Society" <events@ieeecs.org>',
        to: toEmail,
        subject,
        text: textContent,
        html: htmlContent,
      });
      console.log(`[EmailService] Confirmation email sent to ${toEmail}. Message ID: ${info.messageId}`);
      return { success: true, messageId: info.messageId };
    } catch (err) {
      console.error(`[EmailService] Failed sending email to ${toEmail}:`, err.message);
      return { success: false, error: err.message };
    }
  } else {
    // Simulated delivery logging
    console.log('---------------------------------------------------------');
    console.log(`[EmailService SIMULATION] Confirmation Email Triggered:`);
    console.log(`To: ${toEmail}`);
    console.log(`Subject: ${subject}`);
    console.log(`Registration ID: ${registrationId}`);
    console.log('---------------------------------------------------------');
    return { success: true, simulated: true };
  }
}

module.exports = {
  sendRegistrationConfirmation,
};

