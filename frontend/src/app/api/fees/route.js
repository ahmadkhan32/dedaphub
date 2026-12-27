import { portal } from '@/lib/wordpress';
export async function GET(request) {
  const { fees } = await portal();
  const filters = new URL(request.url).searchParams;
  const rows = fees.filter((f) =>
    ['category', 'level', 'university', 'programme'].every(
      (k) => !filters.get(k) || f[k === 'university' ? 'universitySlug' : k] === filters.get(k),
    ),
  );
  return Response.json({ count: rows.length, fees: rows });
}
