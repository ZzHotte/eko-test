import { MailService } from "@sendgrid/mail";

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const FROM_EMAIL = process.env.SENDGRID_FROM || "noreply@ecoeducation.com";
const REPLY_TO = process.env.SENDGRID_REPLY_TO; // optional
const BRAND = {
  name: "EcoEducation",
  primary: "#22c55e", // green
  link: process.env.CLIENT_ORIGIN || "http://localhost:5173",
};

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

function baseEmailHtml(opts: {
  title: string;
  preview?: string;
  intro?: string;
  actionText?: string;
  actionUrl?: string;
  outro?: string;
}) {
  const { title, preview, intro, actionText, actionUrl, outro } = opts;
  const btn =
    actionText && actionUrl
      ? `
    <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0">
      <tr>
        <td align="center" bgcolor="${BRAND.primary}" style="border-radius:8px">
          <a href="${actionUrl}" style="display:inline-block;padding:12px 20px;color:#fff;text-decoration:none;font-weight:600">${actionText}</a>
        </td>
      </tr>
    </table>`
      : "";

  return `
<!doctype html>
<html>
<head>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    /* Dark mode friendly */
    @media (prefers-color-scheme: dark) {
      body { background: #0b1220 !important; color: #e5e7eb !important; }
      .card { background: #111827 !important; color:#e5e7eb !important; }
      .muted { color: #9ca3af !important; }
    }
    a { color: ${BRAND.primary}; }
  </style>
</head>
<body style="background:#f7f7f8;margin:0;padding:24px;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#111827">
  <span style="display:none!important;opacity:0;height:0;width:0;overflow:hidden">${
    preview ?? ""
  }</span>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
    <tr>
      <td align="center">
        <table class="card" role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;background:#ffffff;border-radius:12px;padding:24px">
          <tr>
            <td style="text-align:center;padding-bottom:8px">
              <div style="font-size:20px;font-weight:700;">${BRAND.name}</div>
            </td>
          </tr>
          <tr><td><h1 style="font-size:18px;margin:8px 0 12px 0">${escapeHtml(
            title
          )}</h1></td></tr>
          ${
            intro
              ? `<tr><td><p style=\"margin:0 0 8px 0\">${intro}</p></td></tr>`
              : ""
          }
          ${btn}
          ${
            actionUrl
              ? `<tr><td class="muted" style="color:#6b7280;font-size:12px">If the button doesn't work, copy this link:<br/><a href='${actionUrl}'>${actionUrl}</a></td></tr>`
              : ""
          }
          ${
            outro
              ? `<tr><td><p style=\"margin:16px 0 0 0\">${outro}</p></td></tr>`
              : ""
          }
          <tr><td class="muted" style="color:#6b7280;font-size:12px;padding-top:16px">This is an automated message. Do not reply.</td></tr>
        </table>
        <div class="muted" style="color:#6b7280;font-size:12px;margin-top:12px;text-align:center">© ${new Date().getFullYear()} ${
    BRAND.name
  }</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendEmail(msg: {
  to: string;
  subject: string;
  text: string;
  html: string;
}) {
  try {
    await mailService.send({
      to: msg.to,
      from: FROM_EMAIL,
      replyTo: REPLY_TO,
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
    });
    return true;
  } catch (err) {
    console.error("SendGrid email error:", err);
    return false;
  }
}

// ====== Public APIs ======
export async function sendInvitationEmail(
  to: string,
  type: string,
  title: string,
  inviteUrl: string
) {
  const subject = `Join our ${type} "${title}" on ${BRAND.name}! 🌱`;
  const text = `You've been invited to join the ${type} "${title}" on ${BRAND.name}!\nJoin now: ${inviteUrl}`;
  const html = baseEmailHtml({
    title: "You've been invited! 🌱",
    preview: `Invitation to ${type} – ${title}`,
    intro: `You've been invited to join the <b>${escapeHtml(
      type
    )}</b> "<b>${escapeHtml(title)}</b>" on ${BRAND.name}.`,
    actionText: "Join Now",
    actionUrl: inviteUrl,
    outro: "If you didn't expect this email, you can ignore it.",
  });
  return sendEmail({ to, subject, text, html });
}

export async function sendSecurityEmail(to: string, text: string) {
  const subject = `Security Alert – ${BRAND.name}`;
  const html = baseEmailHtml({
    title: "Security Alert",
    preview: text,
    intro: escapeHtml(text),
    outro:
      "If this wasn't you, we recommend changing your password immediately.",
  });
  return sendEmail({ to, subject, text, html });
}

export async function sendAccountLockoutEmail(
  to: string,
  lockoutMinutes: number
) {
  const subject = `Account Locked – ${BRAND.name}`;
  const text = `Your account has been temporarily locked due to multiple failed login attempts. Please try again in ${lockoutMinutes} minutes.`;
  const html = baseEmailHtml({
    title: "Account Temporarily Locked 🔒",
    preview: `Account locked for ${lockoutMinutes} minutes due to security concerns`,
    intro: `Your account has been temporarily locked due to <b>5 or more failed login attempts</b>. This is a security measure to protect your account.`,
    outro: `Your account will be automatically unlocked in <b>${lockoutMinutes} minutes</b>. If you didn't attempt to log in, please contact support immediately as your account may have been compromised.`,
  });
  return sendEmail({ to, subject, text, html });
}

export async function sendAccountUnlockEmail(to: string) {
  const subject = `Account Unlocked – ${BRAND.name}`;
  const text = `Your account has been unlocked and you can now log in normally.`;
  const html = baseEmailHtml({
    title: "Account Unlocked ✅",
    preview: "Your account is now accessible again",
    intro: `Your account has been automatically unlocked and you can now log in normally.`,
    outro:
      "If you continue to experience issues logging in, please contact our support team.",
  });
  return sendEmail({ to, subject, text, html });
}

export async function sendResetEmail(to: string, resetLink: string) {
  const subject = `Reset your password – ${BRAND.name}`;
  const text = `Use the following link to reset your password (valid for 1 hour): ${resetLink}`;
  const html = baseEmailHtml({
    title: "Reset your password",
    preview: "Password reset link (valid for 1 hour)",
    intro:
      "Click the button below to set a new password. This link expires in 1 hour.",
    actionText: "Reset Password",
    actionUrl: resetLink,
    outro: "If you didn't request this, you can safely ignore this message.",
  });
  return sendEmail({ to, subject, text, html });
}

export async function sendNotificationEmail(
  to: string,
  title: string,
  message: string
) {
  const subject = `${title} – ${BRAND.name}`;
  const text = message;
  const html = baseEmailHtml({
    title: escapeHtml(title),
    preview: message,
    intro: escapeHtml(message),
  });
  return sendEmail({ to, subject, text, html });
}
