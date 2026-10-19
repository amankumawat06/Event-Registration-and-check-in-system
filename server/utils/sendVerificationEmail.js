import { config } from "../config/config.js";

export const sendverificationemail = async (email, name, token) => {
  const verificationLink = `${config.frontendUrl}/verify-email?token=${encodeURIComponent(token)}`;

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": config.brevoApiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: config.brevoSenderName,
        email: config.brevoSenderEmail,
      },
      to: [{ email, name }],
      subject: "Verify your EventHub email",
      htmlContent: `
          <h2>Welcome to EventHub, ${name}!</h2>
          <p>Please verify your email address.</p>
          <a href="${verificationLink}">
            Verify Email
          </a>
          <p>This link expires in 15 minutes.</p>
        `,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Brevo email failed: ${error}`);
  }

  return response.json();
};
