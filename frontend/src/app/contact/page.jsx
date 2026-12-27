import StudentPage from '@/components/StudentPage';
export const metadata = { title: 'Contact DedaHub | DedaHub' };
export default async function Page({ searchParams }) {
  return (
    <StudentPage
      title="Contact DedaHub"
      description="Ask about studying in Malaysia, fees or an existing enquiry."
      kind="contact"
      slug={(await searchParams).university}
    />
  );
}
