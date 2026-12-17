// Treat an interrupted request differently from a definite validation error.
export async function sendMessage(draft, request = fetch) {
  try {
    const response = await request('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(draft),
    });
    if (response.ok && (await response.json()).success === true) {
      return { status: 'sent' };
    }
    if (response.status === 400) {
      return { status: 'error', message: 'Check the name, email and message, then try again.' };
    }
  } catch {
    // A missing response does not tell us whether the server saved the draft.
  }
  return {
    status: 'error',
    message: 'We couldn’t confirm delivery. Your draft is still here if you want to retry.',
  };
}
