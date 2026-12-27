import { NextResponse } from 'next/server';
import { UNIVERSITIES } from '@/data/portalData';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const data = type ? UNIVERSITIES.filter((u) => u.type === type) : UNIVERSITIES;
  return NextResponse.json({ count: data.length, universities: data });
}
