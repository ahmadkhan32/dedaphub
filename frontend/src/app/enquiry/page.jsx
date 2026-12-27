import StudentPage from '@/components/StudentPage';
export const metadata = { title: 'Student enquiry | DedaHub' };
export default async function Page({ searchParams }) {
  return (
    <StudentPage
      title="Student enquiry"
      description="Tell us about your study plans and the questions you would like us to answer."
      kind="counselling"
      slug={(await searchParams).university}
    />
  );
}
