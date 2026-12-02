import { afterEach, describe, expect, it, vi } from 'vitest';

import { sendContactMessage, type ContactFields } from './contact';

const ENDPOINT = 'https://example.invalid/contact';

function stubFetch(impl: typeof fetch) {
  const spy = vi.fn(impl);
  vi.stubGlobal('fetch', spy);
  return spy;
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function fields(overrides: Partial<ContactFields> = {}): ContactFields {
  return {
    name: 'Ioana',
    email: 'ioana@example.com',
    topic: 'Feeling stuck, unsure who I am or what’s next',
    message: 'Hello there.',
    honeypot: '',
    ...overrides,
  };
}

function bodyOf(spy: ReturnType<typeof stubFetch>) {
  const [, init] = spy.mock.calls[0] as [string, RequestInit];
  return JSON.parse(init.body as string) as Record<string, unknown>;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('sendContactMessage', () => {
  it('resolves ok on a 2xx JSON success', async () => {
    stubFetch(async () => jsonResponse({ ok: true }));
    await expect(sendContactMessage(ENDPOINT, fields())).resolves.toEqual({
      ok: true,
    });
  });

  it('posts name, lowercased email, topic, message and the honeypot field', async () => {
    const spy = stubFetch(async () => jsonResponse({ ok: true }));
    await sendContactMessage(
      ENDPOINT,
      fields({ email: '  Ioana@Example.COM ', message: '  Hi.  ' }),
    );

    const [url, init] = spy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(ENDPOINT);
    expect(init.method).toBe('POST');
    expect(init.headers).toMatchObject({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });
    expect(bodyOf(spy)).toEqual({
      name: 'Ioana',
      email: 'ioana@example.com',
      topic: 'Feeling stuck, unsure who I am or what’s next',
      message: 'Hi.',
      _gotcha: '',
    });
  });

  it('rejects a blank name without calling fetch', async () => {
    const spy = stubFetch(async () => jsonResponse({ ok: true }));
    await expect(
      sendContactMessage(ENDPOINT, fields({ name: '   ' })),
    ).resolves.toEqual({ ok: false, reason: 'invalid' });
    expect(spy).not.toHaveBeenCalled();
  });

  it('rejects a malformed email without calling fetch', async () => {
    const spy = stubFetch(async () => jsonResponse({ ok: true }));
    await expect(
      sendContactMessage(ENDPOINT, fields({ email: 'nope' })),
    ).resolves.toEqual({ ok: false, reason: 'invalid' });
    expect(spy).not.toHaveBeenCalled();
  });

  it('rejects a blank message without calling fetch', async () => {
    const spy = stubFetch(async () => jsonResponse({ ok: true }));
    await expect(
      sendContactMessage(ENDPOINT, fields({ message: '   ' })),
    ).resolves.toEqual({ ok: false, reason: 'invalid' });
    expect(spy).not.toHaveBeenCalled();
  });

  it('short-circuits when the honeypot is filled and never calls fetch', async () => {
    const spy = stubFetch(async () => jsonResponse({ ok: true }));
    await expect(
      sendContactMessage(ENDPOINT, fields({ honeypot: 'http://spam.example' })),
    ).resolves.toEqual({ ok: true });
    expect(spy).not.toHaveBeenCalled();
  });

  it('reports network when fetch rejects', async () => {
    stubFetch(async () => {
      throw new TypeError('Failed to fetch');
    });
    await expect(sendContactMessage(ENDPOINT, fields())).resolves.toEqual({
      ok: false,
      reason: 'network',
    });
  });

  it('reports server on a non-2xx response', async () => {
    stubFetch(async () => jsonResponse({ ok: false }, 500));
    await expect(sendContactMessage(ENDPOINT, fields())).resolves.toEqual({
      ok: false,
      reason: 'server',
    });
  });
});
