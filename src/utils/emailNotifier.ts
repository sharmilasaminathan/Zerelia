/**
 * Sends instant email notifications to support@zerelia.shop via FormSubmit.co.
 * Note: The first time FormSubmit receives a submission, it sends a 1-click
 * activation email to support@zerelia.shop (forwarded to your Gmail).
 */
export async function sendSupportEmail(
  subject: string,
  fields: Record<string, string | number | undefined>,
  customerEmail?: string,
  autoResponseMessage?: string
): Promise<boolean> {
  try {
    const cleanPayload: Record<string, string> = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
    };

    if (customerEmail) {
      cleanPayload.email = customerEmail;
    }
    if (autoResponseMessage) {
      cleanPayload._autoresponse = autoResponseMessage;
    }

    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        cleanPayload[key] = String(value);
      }
    }

    const res = await fetch('https://formsubmit.co/ajax/sriramjack045@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    });

    return res.ok;
  } catch (err) {
    console.warn('[Email] Support notification failed:', err);
    return false;
  }
}
