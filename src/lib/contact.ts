import { isValidEmail } from './subscribe';

export type ContactResult =
  { ok: true } | { ok: false; reason: 'invalid' | 'network' | 'server' };

export interface ContactFields {
  name: string;
  email: string;
  topic: string;
  message: string;
  /* Formspree's own spam convention: a non-empty _gotcha is silently
     discarded server-side. Short-circuiting here on the client just saves
     the request. */
  honeypot: string;
}

export async function sendContactMessage(
  endpoint: string,
  { name, email, topic, message, honeypot }: ContactFields,
): Promise<ContactResult> {
  if (honeypot) return { ok: true };
  if (!name.trim() || !isValidEmail(email) || !message.trim())
    return { ok: false, reason: 'invalid' };

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      // Formspree's documented AJAX integration: a JSON body with an
      // Accept header returns JSON instead of redirecting to its own
      // hosted thank-you page.
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        topic,
        message: message.trim(),
        _gotcha: honeypot,
      }),
    });
  } catch {
    return { ok: false, reason: 'network' };
  }

  if (!response.ok) return { ok: false, reason: 'server' };
  return { ok: true };
}
