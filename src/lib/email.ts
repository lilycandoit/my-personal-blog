// Minimal Resend client using fetch, so no extra dependency is needed.
// Docs: https://resend.com/docs/api-reference/emails/send-email

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface ContactNotification {
  name: string;
  email: string;
  message: string;
}

/**
 * Sends a "new contact message" email to the site owner.
 * Returns false (never throws) when Resend is not configured or the request fails,
 * because the message is already stored in the database.
 */
export async function sendContactNotification({ name, email, message }: ContactNotification) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Duong's blog <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn('Contact email skipped: RESEND_API_KEY or CONTACT_TO_EMAIL is not set');
    return false;
  }

  const html = `
    <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
    <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
    <hr />
    <p style="color:#888;font-size:12px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New message from ${name.replace(/[\r\n]+/g, ' ')}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html,
      }),
    });

    if (!res.ok) {
      console.error('Resend error:', res.status, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return false;
  }
}
