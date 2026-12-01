interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const MAX_BODY_BYTES = 10_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request payload too large.' }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ error: 'Invalid request body.' }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request payload too large.' }, 413);
  }

  let payload: ContactPayload;
  try {
    payload = JSON.parse(rawBody) as ContactPayload;
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
  }

  // Quietly succeed for bot submissions that fill the hidden honeypot field
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    console.log(JSON.stringify({ event: 'contact_honeypot_blocked' }));
    return jsonResponse({ ok: true }, 200);
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < 1 || name.length > 120) {
    return jsonResponse({ error: 'Please provide your name.' }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return jsonResponse({ error: 'Please provide a valid email address.' }, 400);
  }
  if (message.length < 10 || message.length > 5000) {
    return jsonResponse({ error: 'Please enter a message of at least 10 characters.' }, 400);
  }

  if (!env.RESEND_API_KEY) {
    console.error(JSON.stringify({ event: 'contact_missing_resend_key' }));
    return jsonResponse({ error: 'Email service is not configured.' }, 500);
  }

  const toEmail = env.CONTACT_TO_EMAIL || 'info@marie-louisekierkegaard.com';
  const fromEmail =
    env.CONTACT_FROM_EMAIL || 'Marie-Louise Kierkegaard <inquiries@marie-louisekierkegaard.com>';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessageHtml = escapeHtml(message).replaceAll('\n', '<br />');

  const html = `
    <div style="font-family: Georgia, serif; color: #1e1d1b; max-width: 560px; line-height: 1.65;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #847e75; margin: 0 0 18px;">
        New Website Inquiry · Marie-Louise Kierkegaard
      </p>
      <p style="margin: 0 0 6px; font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px;">
        <strong>From:</strong> ${safeName} (<a href="mailto:${safeEmail}" style="color: #1e1d1b;">${safeEmail}</a>)
      </p>
      <hr style="border: 0; border-top: 1px solid #e8e4dc; margin: 18px 0;" />
      <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 15px; color: #2b2926;">
        ${safeMessageHtml}
      </p>
    </div>
  `.trim();

  const text = [
    'New Website Inquiry — Marie-Louise Kierkegaard',
    '',
    `From: ${name} <${email}>`,
    '',
    message,
  ].join('\n');

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Inquiry from ${name}`,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error(
        JSON.stringify({
          event: 'resend_send_failed',
          status: resendRes.status,
          detail: errText.slice(0, 500),
        })
      );
      return jsonResponse(
        {
          error:
            'Could not send your message right now. Please email info@marie-louisekierkegaard.com directly.',
        },
        502
      );
    }

    const result = (await resendRes.json()) as { id?: string };
    console.log(JSON.stringify({ event: 'contact_email_sent', emailId: result.id ?? null }));
    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'resend_network_error',
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse(
      {
        error:
          'Could not send your message right now. Please email info@marie-louisekierkegaard.com directly.',
      },
      502
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }

    return jsonResponse({ error: 'Not found.' }, 404);
  },
} satisfies ExportedHandler<Env>;
