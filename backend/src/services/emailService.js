import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import logger from '../utils/logger.js';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpFrom = process.env.SMTP_FROM || '"InfoSpark Support" <support@infospark.com>';

let transporter = null;
let emailMode = 'mock';

if (smtpHost && smtpPort && smtpUser && smtpPass) {
  try {
    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465, // True for port 465, false for other ports e.g. 587
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });
    emailMode = 'smtp';
    logger.info('Nodemailer SMTP transporter initialized successfully.');
  } catch (error) {
    logger.error(`Failed to initialize SMTP transporter: ${error.message}. Falling back to mock email mode.`);
    emailMode = 'mock';
  }
} else {
  logger.warn('SMTP credentials missing. Outgoing emails will be logged to local data files instead of SMTP.');
  emailMode = 'mock';
}

const mockEmailPath = path.resolve('data', 'sent_emails.json');

const emailService = {
  sendAutoReply: async (to, name, ticketTitle, autoReplyText, ticketId) => {
    const subject = `Re: [INFOSPARK #${ticketId}] ${ticketTitle}`;
    
    if (emailMode === 'smtp' && transporter) {
      try {
        const mailOptions = {
          from: smtpFrom,
          to,
          subject,
          text: autoReplyText,
          html: `<div style="font-family: sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;">
            <div style="background-color: #4f46e5; color: white; padding: 12px 20px; border-radius: 6px; font-weight: bold; margin-bottom: 20px;">
              Support Request Received (Ticket #${ticketId})
            </div>
            <p>Dear <strong>${name}</strong>,</p>
            <p>Thank you for reaching out to us. We have received your query regarding "<em>${ticketTitle}</em>".</p>
            <div style="background-color: #f8fafc; border-left: 4px solid #6366f1; padding: 15px; border-radius: 4px; font-family: monospace; white-space: pre-wrap; font-size: 13px; margin: 20px 0;">
              ${autoReplyText.replace(/\n/g, '<br>')}
            </div>
            <p style="font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 15px; margin-top: 20px;">
              This is an automated notification from the InfoSpark AI routing agent. Please do not reply directly to this email.
            </p>
          </div>`
        };

        const info = await transporter.sendMail(mailOptions);
        logger.info(`Real-time auto-reply email sent successfully to ${to}. MessageId: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
      } catch (error) {
        logger.error(`Error sending SMTP email to ${to}: ${error.message}. Logging fallback...`);
        saveMockEmail(to, subject, autoReplyText, ticketId);
        return { success: false, error: error.message };
      }
    } else {
      // Mock mode
      saveMockEmail(to, subject, autoReplyText, ticketId);
      return { success: true, mocked: true };
    }
  }
};

// Helper to write to local sent_emails.json in development/offline modes
function saveMockEmail(to, subject, body, ticketId) {
  try {
    const dataDir = path.resolve('data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    let emailsList = [];
    if (fs.existsSync(mockEmailPath)) {
      try {
        emailsList = JSON.parse(fs.readFileSync(mockEmailPath, 'utf8'));
      } catch (e) {
        emailsList = [];
      }
    }

    const newEmailLog = {
      id: emailsList.length + 1,
      ticket_id: ticketId,
      to,
      subject,
      body,
      sent_at: new Date().toISOString()
    };

    emailsList.push(newEmailLog);
    fs.writeFileSync(mockEmailPath, JSON.stringify(emailsList, null, 2), 'utf8');
    
    logger.info(`[EMAIL SERVICE] [MOCK SEND]: Real-time auto-reply simulation saved to data/sent_emails.json for customer: ${to}`);
  } catch (error) {
    logger.error(`Failed to write mock email logs: ${error.message}`);
  }
}

export default emailService;
