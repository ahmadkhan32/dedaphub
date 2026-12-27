import { portal } from '@/lib/wordpress';
export async function GET(request) {
  const { universities } = await portal();
  const type = new URL(request.url).searchParams.get('type');
  const data = universities.filter((u) => !type || u.type === type);
  return Response.json({ count: data.length, universities: data });
}
