import { NextResponse } from 'next/server';
import { getAllFlattenedFees, EMGS_FEES_OFFICIAL } from '@/data/portalData';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const level = searchParams.get('level');
  const uni = searchParams.get('university');

  let rows = getAllFlattenedFees();
  if (category) rows = rows.filter((r) => r.category === category);
  if (level) rows = rows.filter((r) => r.level === level);
  if (uni) rows = rows.filter((r) => r.universitySlug === uni);

  return NextResponse.json({ count: rows.length, fees: rows, emgs: EMGS_FEES_OFFICIAL });
}
