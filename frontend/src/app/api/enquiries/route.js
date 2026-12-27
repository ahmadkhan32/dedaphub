import { NextResponse } from 'next/server';
import { getSupabaseServiceClient } from '@/lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const fullName = String(body.full_name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();

    if (!fullName || !email || !phone) {
      return NextResponse.json({ error: 'Full name, email, and phone/WhatsApp are required.' }, { status: 400 });
    }

    const payload = {
      enquiry_type: body.enquiry_type || 'counselling',
      full_name: fullName,
      email,
      phone,
      nationality: String(body.nationality || '').trim() || null,
      preferred_level: body.preferred_level || null,
      preferred_university_name: String(body.preferred_university_name || '').trim() || null,
      preferred_course: String(body.preferred_course || '').trim() || null,
      preferred_intake: String(body.preferred_intake || '').trim() || null,
      student_category: body.student_category || 'international',
      message: String(body.message || '').trim() || null,
      status: 'new'
    };

    const supabase = getSupabaseServiceClient();
    if (supabase) {
      const { data, error } = await supabase.from('enquiries').insert(payload).select('id').single();
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ ok: true, id: data?.id, storage: 'supabase' });
    }

    // Optional forward to WordPress REST endpoint when configured
    const wpUrl = process.env.WORDPRESS_API_URL;
    if (wpUrl && !wpUrl.includes('cms.dedaphub.com')) {
      const wpRes = await fetch(`${wpUrl.replace(/\/$/, '')}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (wpRes.ok) {
        return NextResponse.json({ ok: true, storage: 'wordpress' });
      }
    }

    // Graceful demo confirmation when external env vars are not yet connected
    return NextResponse.json({
      ok: true,
      storage: 'pending_env_setup',
      note: 'Configure Supabase or WordPress env vars to persist enquiries permanently.'
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
