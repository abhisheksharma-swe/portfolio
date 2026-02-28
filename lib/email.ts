import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.resend.com',
    port: parseInt(process.env.SMTP_PORT || '465', 10),
    secure: true,
    auth: {
        user: process.env.SMTP_USER || 'resend',
        pass: process.env.SMTP_PASS || 'your_resend_api_key'
    }
});

interface BaseMailOptions {
    to: string;
    subject: string;
    html: string;
}

export const sendEmail = async (options: BaseMailOptions): Promise<void> => {
    const mailOptions = {
        from: process.env.EMAIL_FROM || 'Abhishek Sharma <onboarding@resend.dev>',
        to: options.to,
        subject: options.subject,
        html: options.html,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`[Email] Sent successfully to ${options.to}`);
    } catch (error) {
        console.error(`[Email Error] Failed to send email to ${options.to}:`, error);
    }
};
