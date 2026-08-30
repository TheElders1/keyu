/**
 * Minimal email sender. If SMTP env vars are set, this should be wired up to a
 * real provider (Resend/Postmark/SendGrid) before launch. Until then, links
 * are logged to the server console so the flow is still testable end-to-end.
 */
export async function sendMail(to: string, subject: string, body: string) {
  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

  if (!smtpConfigured) {
    console.log("\n===== [DEV EMAIL — SMTP not configured] =====");
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(body);
    console.log("===============================================\n");
    return;
  }

  // TODO: integrate a real transactional email provider here, e.g.:
  // const nodemailer = await import("nodemailer");
  // const transport = nodemailer.createTransport({ host, port, auth });
  // await transport.sendMail({ from: process.env.SMTP_FROM, to, subject, html: body });
  console.log(`[mailer] SMTP configured but sending is not implemented yet. Would send to ${to}: ${subject}`);
}

export function verificationEmailBody(link: string) {
  return `Welcome to Tumbler Stores! Please verify your email by visiting:\n${link}\n\nOnce verified, your first order ships free.`;
}

export function passwordResetEmailBody(link: string) {
  return `You requested a password reset. Visit this link to set a new password:\n${link}\n\nIf you did not request this, you can ignore this email.`;
}
