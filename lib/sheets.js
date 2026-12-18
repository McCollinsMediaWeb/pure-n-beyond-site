const DEFAULT_TAB = 'PureNBeyond';

export async function appendEnquiryToSheet(enquiry) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL || process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) throw new Error('GOOGLE_SHEET_WEBHOOK_URL is not configured.');

  const payload = {
    sheet: process.env.GOOGLE_SHEET_TAB || DEFAULT_TAB,
    createdAt: enquiry.createdAt,
    brand: enquiry.brand,
    name: enquiry.name,
    company: enquiry.company,
    phone: enquiry.phone,
    businessType: enquiry.businessType,
    volume: enquiry.volume,
    products: Array.isArray(enquiry.products) ? enquiry.products.join(', ') : '',
    notes: enquiry.notes,
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    redirect: 'follow',
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Google Sheet webhook returned ${res.status}`);
  }

  const text = await res.text().catch(() => '');
  if (text) {
    try {
      const json = JSON.parse(text);
      if (json && (json.ok === false || json.status === 'error' || json.error)) {
        throw new Error(json.error || 'Google Sheet webhook rejected submission.');
      }
    } catch (err) {
      if (err instanceof SyntaxError) return;
      throw err;
    }
  }
}
