import { tool } from "langchain";
import { z } from "zod";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,       // tumhara gmail
        pass: process.env.GMAIL_APP_PASSWORD, // Google App Password (normal password nahi chalega)
    },
});

export const gmailTool = tool(
    async ({ to, subject, body }) => {
        try {
            await transporter.sendMail({
                from: process.env.GMAIL_USER,
                to,
                subject,
                text: body,
            });
            return `Email sent to ${to} successfully.`;
        } catch (err) {
            return `Failed to send email: ${err.message}`;
        }
    },
    {
        name: "send_gmail",
        description: "Kisi ko ek email bhejta hai. to, subject aur body zaroori hain.",
        schema: z.object({
            to: z.string().email(),
            subject: z.string(),
            body: z.string(),
        }),
    }
);