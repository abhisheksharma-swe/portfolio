/**
 * Sends contact form messages by email through Gmail.
 * Needs GMAIL_APP_PASSWORD (a Google "app password", not the account password).
 */

import nodemailer from "nodemailer";

const DEFAULT_ADDRESS = "abhisheksharma.byte@gmail.com";

export function isMailConfigured() {
  return Boolean(process.env.GMAIL_APP_PASSWORD);
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const to = process.env.CONTACT_TO || DEFAULT_ADDRESS;
  const user = process.env.GMAIL_USER || to;
  const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: process.env.GMAIL_APP_PASSWORD },
  });

  await transport.sendMail({
    from: { name: "Portfolio contact form", address: user },
    to,
    replyTo: { name: oneLine(data.name), address: data.email },
    subject: `Portfolio: ${oneLine(data.subject)}`,
    text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
  });
}
