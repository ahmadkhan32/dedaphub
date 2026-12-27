import { getSupabaseServiceClient } from '@/lib/supabase';
import { validateSubmission } from '@/lib/countries';
import { portal, wpBase } from '@/lib/wordpress';

const fail = (error, status = 400) => Response.json({ error }, { status });
export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    return fail('Use a JSON request.', 415);
  if (Number(request.headers.get('content-length')) > 16384) return fail('Submission too long.', 413);
  let raw;
  try {
    const body = await request.text();
    if (body.length > 16384) return fail('Submission too long.', 413);
    raw = JSON.parse(body);
  } catch {
    return fail('Check the form and try again.');
  }
  if (raw?.website) return fail('Invalid submission.');
  const requestId = raw?.request_id ?? crypto.randomUUID();
  if (
    typeof requestId !== 'string' ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(requestId)
  )
    return fail('Invalid form reference.');
  try {
    const { countries } = await portal();
    const { data, error } = validateSubmission(raw, countries);
    if (error) return fail(error);
    const token = process.env.WORDPRESS_API_TOKEN;
    if (wpBase && token) {
      const result = await fetch(wpBase + '/enquiries', {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'X-DedaHub-Token': token },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ ...data, request_id: requestId }),
      });
      const saved = result.ok && (await result.json());
      if (saved?.ok && saved.id) return Response.json({ ok: true, storage: 'wordpress' }, { status: 201 });
    } else {
      const db = getSupabaseServiceClient();
      if (db) {
        const result = await db
          .from('enquiries')
          .upsert({ ...data, id: requestId }, { onConflict: 'id', ignoreDuplicates: true });
        if (!result.error && result.status >= 200 && result.status < 300)
          return Response.json({ ok: true, storage: 'supabase' }, { status: 201 });
      }
    }
  } catch {
    /* Keep infrastructure details and submitted personal data out of the response. */
  }
  return fail('We could not confirm receipt. Please use WhatsApp or try again later.', 503);
}
